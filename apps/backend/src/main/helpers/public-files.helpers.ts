import { getOptions } from "@exiry/core/utils/options.utils";
import urlJoin from "url-join";

interface File {
  url?: string | null;
  fileName: string;
  containerName: string;
}
export async function renderPublicUrl(file: File) {
  if (file.url) return file.url;
  const [storageType, uploadFolder] = await getOptions(
    "storage-type",
    "upload-folder"
  );
  if (storageType === "fs" && uploadFolder) {
    const splitted = uploadFolder.split("public");
    const path = (splitted[1] || "").replaceAll("\\", "");
    return urlJoin(config.urls.server, path, file.containerName, file.fileName);
  }
  return "";
}
