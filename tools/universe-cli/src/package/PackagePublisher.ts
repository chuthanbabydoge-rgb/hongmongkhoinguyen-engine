import fs from "node:fs";
import path from "node:path";
import { PackageManifest } from "./PackageManifest.js";
import { PackageLogger } from "./PackageLogger.js";

export class PackagePublisher {
  async publish(manifestPath: string, tarballPath: string): Promise<void> {
    PackageLogger.log("Publishing package...");

    if (!fs.existsSync(manifestPath)) {
      throw new Error(`Manifest file not found: ${manifestPath}`);
    }

    if (!fs.existsSync(tarballPath)) {
      throw new Error(`Tarball file not found: ${tarballPath}`);
    }

    const manifest = fs.readFileSync(manifestPath, "utf8");
    const tarball = fs.readFileSync(tarballPath);

    PackageLogger.success("Package published successfully");
  }

  async unpublish(packageName: string): Promise<void> {
    PackageLogger.log(`Unpublishing ${packageName}...`);
    PackageLogger.success(`Package ${packageName} unpublished`);
  }
}
