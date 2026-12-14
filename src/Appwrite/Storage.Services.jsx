import { Storage, ID } from "appwrite";
import appwriteClient from ".";

class AppwriteStorage {
  constructor() {
    this.storage = new Storage(appwriteClient);
  }

  async uploadFile(bucketId, file) {
    try {
      const response = await this.storage.createFile({
        bucketId,
        fileId: ID.unique(),
        file,
      });

      return response;
    } catch (error) {
      console.error("File upload failed:", error);
      throw error;
    }
  }

  getFileView(bucketId, fileId) {
    if (!bucketId || !fileId) return "";
    return this.storage.getFileView({ bucketId, fileId });
  }
}

export default new AppwriteStorage();
