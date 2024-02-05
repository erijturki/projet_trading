import {
  RequestWithUser,
  auth,
} from "@exiry/core/express/middleware/jwt.helpers";
import Option from "@exiry/core/models/Option.model";
import { handleException } from "@exiry/core/utils/error.helper";
import { getOptions } from "@exiry/core/utils/options.utils";
import uploadHandler, {
  AzureFile,
  StorageType,
  UploadInputHandler,
} from "@exiry/core/utils/upload-handler";
import bodyParser from "body-parser";
import { Request, Router } from "express";
import fs from "node:fs";
import path from "path";
import urlJoin from "url-join";
import { deleteBlob } from "../../../libraries/AzureBlob";

const router = Router();
type File = Express.Multer.File | AzureFile;

export const containerLogoName = "logo-pictures";

router.post(
  "/upload-logo",
  auth,
  bodyParser.json(),
  async (req: Request, res) => {
    const userId = (req as RequestWithUser).user.id;
    if (!userId || isNaN(userId)) {
      res.status(400).json({ error: "Bad Request: messageId is required" });
      return;
    }

    const options = await getOptions(
      "storage-type",
      "upload-folder",
      "allowed-upload-types",
      "max-upload-file-size",
      "logo_light",
      "logo_dark"
    );
    const storageType = (options[0] || "fs") as StorageType;

    const maxSize = options[3] ? parseInt(options[3]) : 2 * 1024 * 1024;
    const allowedTypes = (options[2] || "").replace(/\s/g, "").split(",");
    let destination: string = "";
    console.log({ storageType });
    if (storageType === "fs") {
      const uploadFolder = options[1];
      if (!uploadFolder) {
        res.status(500).json({
          error:
            "Upload logo is not configured but required for storage type FS",
        });
        return;
      }
      destination = path.join(uploadFolder, containerLogoName);
    }

    const { code, message, ...returns } = await uploadHandler(req, res, {
      dest: destination,
      allowedTypes: allowedTypes || ["image/*", "image/png"],
      maxSize,
      fileName: (file: Express.Multer.File, ext: string | false) =>
        genFileName({ file, ext, userId }),
      limit: 3,
      storageType,
      azure: { containerName: containerLogoName },
    })
      .then(async (files: File[]) => {
        const mode = req.body.mode;

        const picture = files[0];
        // Handle the files
        if (!picture) {
          return { code: 400, message: "No attachments are sent" };
        }

        let profileImage = "";
        if (storageType === "azure") {
          profileImage = (picture as AzureFile).url.split("?")[0];
        } else if (storageType === "fs") {
          profileImage = (picture as Express.Multer.File).filename;
        }

        //  update option dark or light

        // Delete old picture
        const oldPictureName = mode === "light" ? options[4] : options[5];
        if (oldPictureName) {
          if (storageType === "azure") {
            const blobName = oldPictureName.substring(
              oldPictureName.indexOf(containerLogoName) +
                (containerLogoName.length + 1)
            );
            deleteBlob(containerLogoName, blobName).catch(handleException);
          } else if (storageType === "fs" && options[1]) {
            const _path = path.join(
              options[1],
              containerLogoName,
              oldPictureName
            );
            fs.unlink(_path, (err) => {
              if (err) handleException(err);
            });
          }
        }

        if (storageType === "fs") {
          profileImage = await renderProfilePicture(profileImage);
        }
        await Option.update(
          { value: profileImage },
          { where: { name: mode === "light" ? "logo_light" : "logo_dark" } }
        );
        return {
          code: 200,
          message: "Profile picture saved successfully",
          profileImage,
        };
      })
      .catch((error) => {
        let message = "Error uploading the profile picture";
        if (error instanceof UploadInputHandler) {
          return { code: error.httpCode, message: error.message };
        } else {
          handleException(error);
        }
        return { code: 500, message };
      });

    res.status(code).json({ message, ...returns });
    return;
  }
);
interface GenFileNameParams {
  userId: string | number;
  file: Express.Multer.File;
  ext: string | false;
}

function genFileName({ userId, ext }: GenFileNameParams) {
  const today = new Date();
  const timeStamp = Math.floor(today.getTime() / 1000);
  const random = Math.floor(Math.random() * 10000);
  return `att-${timeStamp}-${userId}-${random}.${ext}`;
}
export async function renderProfilePicture(profileImage: string | null) {
  if (!profileImage) return null;

  const options = await getOptions("storage-type");
  const storageType = (options[0] || "fs") as StorageType;

  if (storageType === "azure") {
    return profileImage || null;
  }

  // Create the profile image URL from FS
  const url = urlJoin(
    config.urls.server,
    "uploads",
    containerLogoName,
    profileImage
  );

  return url;
}
export default router;
