import fs from "node:fs";
import path from "node:path";

export class PackageCache {
  private cacheDir: string;

  constructor(root: string) {
    this.cacheDir = path.join(root, ".cache", "packages");
    this.ensureCacheDir();
  }

  private ensureCacheDir(): void {
    if (!fs.existsSync(this.cacheDir)) {
      fs.mkdirSync(this.cacheDir, { recursive: true });
    }
  }

  getCachePath(packageName: string, version: string): string {
    return path.join(this.cacheDir, `${packageName}@${version}`);
  }

  has(packageName: string, version: string): boolean {
    const cachePath = this.getCachePath(packageName, version);
    return fs.existsSync(cachePath);
  }

  get(packageName: string, version: string): Buffer | null {
    const cachePath = this.getCachePath(packageName, version);
    if (!fs.existsSync(cachePath)) {
      return null;
    }
    return fs.readFileSync(cachePath);
  }

  set(packageName: string, version: string, data: Buffer): void {
    const cachePath = this.getCachePath(packageName, version);
    fs.writeFileSync(cachePath, data);
  }

  remove(packageName: string, version: string): void {
    const cachePath = this.getCachePath(packageName, version);
    if (fs.existsSync(cachePath)) {
      fs.unlinkSync(cachePath);
    }
  }

  clean(): void {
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
        size += stats.size;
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
