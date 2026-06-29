import fs from "node:fs";
import path from "node:path";

export class AssetStorage {
  constructor(private readonly storagePath: string) {}

  store(assetId: string, data: Buffer): void {
    const filePath = path.join(this.storagePath, assetId);
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, data);
  }

  retrieve(assetId: string): Buffer | null {
    const filePath = path.join(this.storagePath, assetId);
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath);
    }
    return null;
  }

  exists(assetId: string): boolean {
    const filePath = path.join(this.storagePath, assetId);
    return fs.existsSync(filePath);
  }

  delete(assetId: string): void {
    const filePath = path.join(this.storagePath, assetId);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
}
