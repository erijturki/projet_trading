import { BlobDeleteOptions, ContainerClient } from "@azure/storage-blob";
import { init } from "./init";

export async function deleteBlobIfItExists(
  container: ContainerClient | string,
  blobName: string
) {
  const options = {
    deleteSnapshots: "include",
  } as BlobDeleteOptions;
  // Handle the container client
  let containerClient: ContainerClient;
  if (typeof container === "string") {
    containerClient = await init({ containerName: container });
  } else {
    containerClient = container;
  }
  // Create blob client from container client
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  await blockBlobClient.deleteIfExists(options);
}

export async function deleteBlob(
  container: ContainerClient | string,
  blobName: string
) {
  const options = {
    deleteSnapshots: "include",
  } as BlobDeleteOptions;
  // Handle the container client
  let containerClient: ContainerClient;
  if (typeof container === "string") {
    containerClient = await init({ containerName: container });
  } else {
    containerClient = container;
  }
  // Create blob client from container client
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);
  await blockBlobClient.delete(options);
}
