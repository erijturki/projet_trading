import {
  RequestWithUser,
  auth,
} from "@exiry/core/express/middleware/jwt.helpers";
import { handleException } from "@exiry/core/utils/error.helper";
import { getOptions } from "@exiry/core/utils/options.utils";
import uploadHandler, {
  AzureFile,
  StorageType,
  UploadInputHandler,
} from "@exiry/core/utils/upload-handler";
import { Request, Router } from "express";
import fs from "node:fs";
import path from "path";
import { deleteBlob } from "../../../libraries/AzureBlob";
import { renderProfilePicture } from "./helpers";
import { User } from "./models";

const router = Router();

export const containerName = "profile-pictures";
type File = Express.Multer.File | AzureFile;

router.post("/upload-profile", auth, async (req: Request, res) => {
  const userId = (req as RequestWithUser).user.id;

  if (!userId || isNaN(userId)) {
    res.status(400).json({ error: "Bad Request: messageId is required" });
    return;
  }

  const options = await getOptions(
    "storage-type",
    "upload-folder",
    "allowed-upload-types",
    "max-upload-file-size"
  );
  const storageType = (options[0] || "fs") as StorageType;

  const maxSize = options[3] ? parseInt(options[3]) : 2 * 1024 * 1024;
  const allowedTypes = (options[2] || "").replace(/\s/g, "").split(",");
  let destination: string = "";
  if (storageType === "fs") {
    const uploadFolder = options[1];
    if (!uploadFolder) {
      res.status(500).json({
        error:
          "Upload folder is not configured but required for storage type FS",
      });
      return;
    }
    destination = path.join(uploadFolder, containerName);
  }

  const { code, message, ...returns } = await uploadHandler(req, res, {
    dest: destination,
    allowedTypes: allowedTypes || ["image/*", "image/png"],
    maxSize,
    fileName: (file: Express.Multer.File, ext: string | false) =>
      genFileName({ file, ext, userId }),
    limit: 3,
    storageType,
    azure: { containerName },
  })
    .then(async (files: File[]) => {
      const picture = files[0];
      // Handle the files
      if (!picture) {
        return { code: 400, message: "No attachments are sent" };
      }

      const oldData = await User.findByPk(userId, {
        attributes: ["profileImage"],
      });

      let profileImage = "";
      if (storageType === "azure") {
        profileImage = (picture as AzureFile).url.split("?")[0];
      } else if (storageType === "fs") {
        profileImage = (picture as Express.Multer.File).filename;
      }
      await User.update({ profileImage }, { where: { id: userId } });

      // Delete old picture
      const oldPictureName = oldData?.profileImage;
      if (oldPictureName) {
        if (storageType === "azure") {
          const blobName = oldPictureName.substring(
            oldPictureName.indexOf(containerName) + (containerName.length + 1)
          );
          deleteBlob(containerName, blobName).catch(handleException);
        } else if (storageType === "fs" && options[1]) {
          const _path = path.join(options[1], containerName, oldPictureName);
          fs.unlink(_path, (err) => {
            if (err) handleException(err);
          });
        }
      }

      if (storageType === "fs") {
        profileImage = await renderProfilePicture(profileImage);
      }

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
});

export const containerLogoName = "Logo-pictures";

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

export default router;
