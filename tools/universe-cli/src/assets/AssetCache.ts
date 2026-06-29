import fs from "node:fs";
import path from "node:path";

export class AssetCache {
  private cacheDir: string;

  constructor(root: string) {
    this.cacheDir = path.join(root, ".cache", "assets");
    this.ensureCacheDir();
  }

  private ensureCacheDir(): void {
    if (!fs.existsSync(this.cacheDir)) {
      fs.mkdirSync(this.cacheDir, { recursive: true });
    }
  }

  getCachePath(key: string): string {
    return path.join(this.cacheDir, key);
  }

  has(key: string): boolean {
    return fs.existsSync(this.getCachePath(key));
  }

  get(key: string): Buffer | null {
    const cachePath = this.getCachePath(key);
    if (!fs.existsSync(cachePath)) {
      return null;
    }
    return fs.readFileSync(cachePath);
  }

  set(key: string, data: Buffer): void {
    const cachePath = this.getCachePath(key);
    fs.writeFileSync(cachePath, data);
  }

  remove(key: string): void {
    const cachePath = this.getCachePath(key);
    if (fs.existsSync(cachePath)) {
      fs.unlinkSync(cachePath);
    }
  }

  clear(): void {
    if (fs.existsSync(this.cacheDir)) {
      fs.rmSync(this.cacheDir, { recursive: true, force: true });
      this.ensureCacheDir();
    }
  }

  getSize(): number {
    let size = 0;
    if (fs.existsSync(this.cacheDir)) {
      const files = fs.readdirSync(this.cacheDir);
      for (const file of files) {
        const filePath = path.join(this.cacheDir, file);
        const stats = fs.statSync(filePath);
        if (stats.isFile()) {
          size += stats.size;
        }
      }
    }
    return size;
  }

  list(): string[] {
    if (!fs.existsSync(this.cacheDir)) {
      return [];
    }
    return fs.readdirSync(this.cacheDir);
  }
}
