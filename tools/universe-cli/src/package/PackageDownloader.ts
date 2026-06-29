import { Package } from "./Package.js";

export class PackageDownloader {
  async download(packageName: string, version: string, url: string): Promise<Buffer> {
    throw new Error("Package download not implemented");
  }

  async downloadFromRepository(packageName: string, version: string): Promise<Buffer> {
    throw new Error("Repository download not implemented");
  }

  async verifyIntegrity(data: Buffer, integrity: string): Promise<boolean> {
    return true;
  }
}
