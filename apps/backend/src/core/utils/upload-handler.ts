import { Request, Response } from "express";
import { existsSync } from "fs";
import { extension } from "mime-types";
import multer, { diskStorage } from "multer";
import { MulterAzureStorage } from "multer-azure-blob-storage";
import fs from "node:fs";
import { getOption } from "./options.utils";

export type StorageType = "fs" | "azure";

export type FileNameFn = (
  fileName: Express.Multer.File,
  ext: string | false
) => string;

export interface UploadHandlerOptions {
  fileName: string | FileNameFn;
  allowedTypes?: string[];
  limit?: number;
  maxSize?: number;
  storageType?: StorageType;
  returnBody?: boolean;
}

export interface UploadHandlerOptionsFS extends UploadHandlerOptions {
  storageType?: "fs";
  dest: string;
}

export interface UploadHandlerOptionsAzure extends UploadHandlerOptions {
  storageType: "azure";
  azure: {
    containerName: string;
  };
}

export interface AzureFile {
  /** Name of the form field associated with this file. */
  fieldname: string;
  /** Name of the file on the uploader's computer. */
  originalname: string;
  /**
   * Value of the `Content-Transfer-Encoding` header for this file.
   * @deprecated since July 2015
   * @see RFC 7578, Section 4.7
   */
  encoding: string;
  /** Value of the `Content-Type` header for this file. */
  mimetype: string;

  /** Blob/file name of created blob in Azure storage */
  blobName: string;
  /** Name of azure storage container where the blob/file was uploaded to.*/
  container: string;

  /**
   * Type of blob.
   *
   * From the result of call to azure's getBlobProperties() of blobService
   **/
  blobType: "BlockBlob" | "PageBlob" | "AppendBlob";
  /**
   * Size of the blob.
   *
   * From the result of call to azure's getBlobProperties() of blobService
   * */
  size: number;
  blobSize: string;
  /**
   * Etag.
   *
   * From the result of call to azure's getBlobProperties() of blobService
   **/
  etag: string;
  /**
   * Blob's metadata.
   *
   * From the result of call to azure's getBlobProperties() of blobService
   * */
  metadata: any;
  /** The full url to access the uploaded blob/file.	*/
  url: string;
}

type FilesAndBody<
  T extends UploadHandlerOptionsFS | UploadHandlerOptionsAzure,
  B = unknown
> = {
  body: B;
  files: T["storageType"] extends "azure" ? AzureFile[] : Express.Multer.File[];
};

type ReturnPayload<
  T extends UploadHandlerOptionsFS | UploadHandlerOptionsAzure
> = T["returnBody"] extends true
  ? FilesAndBody<T>
  : T["storageType"] extends "azure"
  ? AzureFile[]
  : Express.Multer.File[];

type ReturnType<T extends UploadHandlerOptionsFS | UploadHandlerOptionsAzure> =
  T["storageType"] extends "azure" ? AzureFile[] : Express.Multer.File[];

export class UploadInputHandler extends Error {
  public code?: string;
  public httpCode: number;
  constructor(msg: string, httpCode: number, code?: string) {
    super(msg);
    // Set the prototype explicitly.
    Object.setPrototypeOf(this, UploadInputHandler.prototype);
    this.code = code;
    this.httpCode = httpCode;
    this.stack = (<any>new Error()).stack;
  }

  sayHello() {
    return "hello " + this.message;
  }
}

export default async function uploadHandler<
  T extends UploadHandlerOptionsFS | UploadHandlerOptionsAzure,
  Body = unknown
>(req: Request, res: Response, options: T) {
  if (options.storageType !== "azure" && !fs.existsSync(options.dest)) {
    fs.mkdirSync(options.dest, { recursive: true });
  }

  const {
    fileName,
    allowedTypes,
    limit = 5,
    maxSize = options.maxSize || 6000000,
  } = options;

  if (!fileName) throw new Error("File name is required.");
  if (!Array.isArray(allowedTypes) || allowedTypes.length === 0) {
    throw new Error("File types is required.");
  }
  if (!options.storageType || options.storageType === "fs") {
    // Check if folder(dest) exist
    if (!existsSync(options.dest))
      throw new Error("Destination folder does not exist");
  }

  const renderFileName = (file: Express.Multer.File) => {
    const ext = extension(file.mimetype);
    if (typeof fileName === "function") return fileName(file, ext);
    return `${fileName}.${ext}`;
  };

  let storage: MulterAzureStorage | multer.StorageEngine;
  if (options.storageType === "azure") {
    const connectionString =
      process.env.AZURE_STORAGE_CONNECTION_STRING ||
      (await getOption("azure-storage-connection-string"));
    if (!connectionString) {
      throw new Error(
        "No Azure storage connection string found in .env or db.options"
      );
    }
    storage = new MulterAzureStorage({
      connectionString,
      containerName: options.azure.containerName,
      blobName: (req: any, file: Express.Multer.File) => {
        return new Promise<string>((resolve) => resolve(renderFileName(file)));
      },
      containerAccessLevel: "blob",
      urlExpirationTime: -1,
    });
  } else {
    storage = diskStorage({
      destination: (req, file, callback) => callback(null, options.dest),
      filename: (req, file, callback) => callback(null, renderFileName(file)),
    });
  }

  const fileFilter = (
    _req: Request,
    file: Express.Multer.File,
    callback: multer.FileFilterCallback
  ) => {
    if (allowedTypes.includes(file.mimetype)) {
      callback(null, true);
      return;
    }
    const fileMimeType = file.mimetype;
    const s = fileMimeType.split("/");
    if (allowedTypes.includes(`${s[0]}/*`)) {
      callback(null, true);
      return;
    }
    const error = new UploadInputHandler(
      `Only types ${allowedTypes
        .map((i) => i.split("/")[1])
        .join(", ")} are allowed.`,
      400
    );
    callback(error);
  };

  const p = new Promise((resolve, reject) => {
    multer({ storage, fileFilter, limits: { fileSize: maxSize } }).array(
      "files",
      limit
    )(req, res, (err) => {
      if (err) {
        reject(err);
      } else {
        const files = Array.isArray(req.files) ? req.files : [];
        if (options.returnBody) {
          if (files.length === 0 && !req.body) {
            reject(new UploadInputHandler("No body or files found", 400));
          } else resolve({ files, body: req.body });
        } else {
          if (files.length === 0) {
            reject(new UploadInputHandler("No files found", 400));
          } else resolve(files);
        }
        delete req.files;
      }
    });
  });

  const data = await p;

  if (options.returnBody) {
    return {
      files: (data as any).files,
      body: (data as any).body as Body,
    } as FilesAndBody<T, Body>;
  }

  return data as ReturnType<T>;
}
