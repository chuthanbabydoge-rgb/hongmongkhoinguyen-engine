import fs from "node:fs";
import path from "node:path";
import { Package } from "./Package.js";
import { PackageCache } from "./PackageCache.js";
import { PackageDownloader } from "./PackageDownloader.js";
import { PackageValidator } from "./PackageValidator.js";
import { PackageLogger } from "./PackageLogger.js";

export class PackageInstaller {
  constructor(
    private readonly cache: PackageCache,
    private readonly downloader: PackageDownloader,
    private readonly validator: PackageValidator
  ) {}

  async install(pkg: Package, targetPath: string): Promise<void> {
    PackageLogger.log(`Installing ${pkg.name}@${pkg.version}...`);

    if (this.cache.has(pkg.name, pkg.version)) {
      PackageLogger.log(`Using cached version of ${pkg.name}@${pkg.version}`);
      const cached = this.cache.get(pkg.name, pkg.version);
      if (cached) {
        this.extract(cached, targetPath);
        return;
      }
    }

    PackageLogger.log(`Downloading ${pkg.name}@${pkg.version}...`);
    const data = await this.downloader.download(pkg.name, pkg.version, pkg.path ?? "");
    
    PackageLogger.log(`Caching ${pkg.name}@${pkg.version}...`);
    this.cache.set(pkg.name, pkg.version, data);

    PackageLogger.log(`Extracting ${pkg.name}@${pkg.version}...`);
    this.extract(data, targetPath);

    PackageLogger.success(`Successfully installed ${pkg.name}@${pkg.version}`);
  }

  async uninstall(packageName: string, targetPath: string): Promise<void> {
    PackageLogger.log(`Uninstalling ${packageName}...`);

    const packagePath = path.join(targetPath, "node_modules", packageName);
    if (fs.existsSync(packagePath)) {
      fs.rmSync(packagePath, { recursive: true, force: true });
      PackageLogger.success(`Successfully uninstalled ${packageName}`);
    } else {
      PackageLogger.warn(`Package ${packageName} not found at ${packagePath}`);
    }
  }

  private extract(data: Buffer, targetPath: string): void {
    const nodeModulesPath = path.join(targetPath, "node_modules");
    if (!fs.existsSync(nodeModulesPath)) {
      fs.mkdirSync(nodeModulesPath, { recursive: true });
    }
    fs.writeFileSync(path.join(nodeModulesPath, "package.tar.gz"), data);
  }
}
