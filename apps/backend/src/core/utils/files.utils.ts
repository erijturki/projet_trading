import fs from "fs";
import path from "path";
import urlJoin from "url-join";
import { ReadStream } from "fs-capacitor";

const defaultUploadFolder = "public/uploads/misc/";
const defaultAllowedFileMime = ["image/jpeg", "image/jpg", "image/png"];
const toRoot = "../../../";

export interface FileUpload {
  createReadStream(): ReadStream;
  filename: string;
  mimetype: string;
  encoding: string;
}

interface UploadFileData {
  destination?: string;
  file: FileUpload;
  allowedFileMime?: string[];
  savedFileName: string;
}

/**
 * Upload a file to the server
 * @param {UploadFileData} data
 * @returns {Promise} Saved file name
 */
export async function uploadFile(data: UploadFileData): Promise<string> {
  // Get the vars
  let { savedFileName } = data;

  // Get back to the root of the server folder
  const destination = data.destination || defaultUploadFolder;
  const uploadFolder = path.join(__dirname, toRoot, destination);

  // If the file does not exist, create it
  if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder);

  // Get the file vars
  const { mimetype, createReadStream } = await data.file;

  // Validate file metadata
  const allowedFileMime = data.allowedFileMime || defaultAllowedFileMime;
  if (!allowedFileMime.includes(mimetype)) {
    throw new Error("Mime type is not allowed");
  }

  // Prepare the destination
  if (!savedFileName) {
    const today = new Date();
    const mimeType_temp = mimetype.split("/");
    savedFileName =
      today.getFullYear() +
      ("0" + (today.getMonth() + 1)).slice(-2) +
      today.getDate() +
      "-" +
      today.getTime() +
      "." +
      mimeType_temp[1];
  }

  // Save the file
  return new Promise((resolve, reject) => {
    createReadStream()
      .pipe(fs.createWriteStream(path.join(uploadFolder, savedFileName)))
      .on("close", function () {
        resolve(savedFileName);
      })
      .on("error", function (error: any) {
        catchError(error);
        reject(error);
      });
  });
}

/**
 * Render file URL
 * Get the file name of .jpg file and verify it's existence
 * The file will return a null if the file is not existing of the server public folder
 * @param String fileName file name with no URL (ex: 20190830-1567181256802-87.jpeg)
 */
export function getFilePublicUrl(
  filename: string,
  folder: string
): string | null {
  if (filename.indexOf("http://") >= 0 || filename.indexOf("https://") >= 0) {
    return filename;
  }
  const path = folder || defaultUploadFolder;

  const _fileExists = fileExists(filename, path);
  if (!_fileExists) return null;

  return urlJoin(config.urls.server, path, filename);
}

export function fileExists(filename: string, folder: string): string | null {
  const _path = folder || defaultUploadFolder;
  const filePath = path.join(__dirname, toRoot, _path, filename);
  if (fs.existsSync(filePath)) return filePath;
  return null;
}

/**
 * Render public server url
 * @param url Url part with no domain
 * @returns public url with the server domain
 */
export const fromUrl = (url: string) => urlJoin(config.urls.server, url);

/**
 * Render a frontend url
 * @param url Url part with no domain
 * @returns public url with the frontend domain
 */
export const frontUrl = (url: string, isContact: boolean) => {
  const folderName = isContact ? "frontendCustomer" : "frontendStaff";
  if (!config.urls[folderName]) {
    throw new Error(`ConfigError: config.urls[${folderName}] is not found.`)
  }
  return urlJoin(config.urls[folderName], url);
};
