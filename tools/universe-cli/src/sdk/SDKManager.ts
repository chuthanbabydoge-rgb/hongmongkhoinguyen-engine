import fs from "node:fs";
import path from "node:path";

export class SDKManager {
  constructor(private readonly sdkPath: string) {}

  list(): string[] {
    if (!fs.existsSync(this.sdkPath)) {
      return [];
    }
    return fs.readdirSync(this.sdkPath).filter((entry) => fs.statSync(path.join(this.sdkPath, entry)).isDirectory());
  }

  add(name: string): void {
    const sdkDir = path.join(this.sdkPath, name);
    if (!fs.existsSync(sdkDir)) {
      fs.mkdirSync(sdkDir, { recursive: true });
    }
  }
}
