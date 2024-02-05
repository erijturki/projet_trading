import { BlobServiceClient } from "@azure/storage-blob";
import { RestError } from "@azure/core-rest-pipeline";
import { handleException } from "@exiry/core/utils/error.helper";

const ASCS = process.env.AZURE_STORAGE_CONNECTION_STRING;

interface AzureBlobInitOptions {
  containerName: string;
}

export async function init(options: AzureBlobInitOptions) {
  try {
    if (!ASCS) {
      throw Error("Azure Storage Connection string not found");
    }

    // Create the BlobServiceClient object with connection string
    const blobServiceClient = BlobServiceClient.fromConnectionString(ASCS);

    // Get a reference to a container
    const containerName = options.containerName;
    const containerClient = blobServiceClient.getContainerClient(containerName);

    // Create the container
    try {
      const createContainerResponse = await containerClient.create({
        access: "blob",
      });
      logger.info(
        `Container was created successfully.\n\trequestId:${createContainerResponse.requestId}\n\tURL: ${containerClient.url}`
      );
    } catch (error) {
      // @ts-ignore
      if (error?.code !== "ContainerAlreadyExists") handleException(error);
    }

    return containerClient;
  } catch (error) {
    handleException(error);
    throw error;
  }
}
