import { Injectable } from "@nestjs/common";
import { BlobServiceClient } from "@azure/storage-blob";
import {
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters,
  BlobSASPermissions,
} from "@azure/storage-blob";
@Injectable()
export class AzureService {
  private blobServiceClient: BlobServiceClient;

  constructor() {
    this.blobServiceClient =
      BlobServiceClient.fromConnectionString(
        process.env.AZURE_STORAGE_CONNECTION_STRING!,
      );
  }
generateSasUrl(blobName: string) {
  const accountName =
    process.env.AZURE_STORAGE_ACCOUNT_NAME!;

  const accountKey =
    process.env.AZURE_STORAGE_ACCOUNT_KEY!;

  const containerName = "profile-pics";

  const sharedKeyCredential =
    new StorageSharedKeyCredential(
      accountName,
      accountKey,
    );

  const sasToken =
    generateBlobSASQueryParameters(
      {
        containerName,
        blobName,
        permissions:
          BlobSASPermissions.parse("r"),
        startsOn: new Date(),
        expiresOn: new Date(
          Date.now() + 24 * 60 * 60 * 1000,
        ), // 24 hours
      },
      sharedKeyCredential,
    ).toString();

  return `https://${accountName}.blob.core.windows.net/${containerName}/${blobName}?${sasToken}`;
}
  async uploadFile(file:any) {
    const containerName = "profile-pics";

    const containerClient =
      this.blobServiceClient.getContainerClient(
        containerName,
      );

    // Creates container automatically if missing
    await containerClient.createIfNotExists();

    const fileName =
      Date.now() + "-" + file.originalname;

    const blockBlobClient =
      containerClient.getBlockBlobClient(
        fileName,
      );

    await blockBlobClient.uploadData(
      file.buffer,
    );

   return fileName;;
  }
}