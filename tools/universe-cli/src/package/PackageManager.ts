import fs from "node:fs";
import path from "node:path";
import { Package } from "./Package.js";
import { PackageManifest, PackageManifestParser } from "./PackageManifest.js";
import { PackageLock, PackageLockManager } from "./PackageLock.js";
import { PackageRegistry } from "./PackageRegistry.js";
import { PackageCache } from "./PackageCache.js";
import { PackageInstaller } from "./PackageInstaller.js";
import { PackageResolver } from "./PackageResolver.js";
import { PackageDownloader } from "./PackageDownloader.js";
import { PackageValidator } from "./PackageValidator.js";
import { PackagePublisher } from "./PackagePublisher.js";
import { PackageDependencyResolver } from "./PackageDependency.js";
import { PackageLogger } from "./PackageLogger.js";
import { EventManager } from "../events/EventManager.js";

export const PackageEvents = {
  PackageInstalling: "package.installing",
  PackageInstalled: "package.installed",
  PackageRemoved: "package.removed",
  PackageUpdated: "package.updated",
  PackagePublished: "package.published"
} as const;

export class PackageManager {
  private static instance: PackageManager;
  readonly registry = new PackageRegistry();
  readonly cache: PackageCache;
  readonly installer: PackageInstaller;
  readonly resolver: PackageResolver;
  readonly validator = new PackageValidator();
  readonly publisher = new PackagePublisher();
  readonly dependencyResolver = new PackageDependencyResolver();
  private lock: PackageLock;

  constructor(root: string) {
    this.cache = new PackageCache(root);
    const downloader = new PackageDownloader();
    this.installer = new PackageInstaller(this.cache, downloader, this.validator);
    this.resolver = new PackageResolver(this.registry);
    this.lock = this.loadLock(root);
  }

  static getInstance(root?: string): PackageManager {
    if (!PackageManager.instance) {
      PackageManager.instance = new PackageManager(root ?? process.cwd());
    }
    return PackageManager.instance;
  }

  static reset(): void {
    PackageManager.instance = new PackageManager(process.cwd());
  }

  private loadLock(root: string): PackageLock {
    const lockPath = path.join(root, "hmk-lock.json");
    if (fs.existsSync(lockPath)) {
      return PackageLockManager.parse(fs.readFileSync(lockPath, "utf8"));
    }
    return PackageLockManager.create();
  }

  private saveLock(root: string): void {
    const lockPath = path.join(root, "hmk-lock.json");
    fs.writeFileSync(lockPath, PackageLockManager.stringify(this.lock));
  }

  async install(packageName: string, version?: string): Promise<void> {
    PackageLogger.log(`Installing ${packageName}${version ? `@${version}` : ""}...`);
    EventManager.getInstance().emit(PackageEvents.PackageInstalling, { name: packageName, version }, "PackageManager");

    const pkg = this.resolver.resolve(packageName, version);
    if (!pkg) {
      throw new Error(`Package not found: ${packageName}`);
    }

    await this.installer.install(pkg, process.cwd());

    PackageLockManager.addPackage(this.lock, packageName, {
      name: packageName,
      version: pkg.version,
      resolved: pkg.path ?? "",
      dependencies: pkg.dependencies
    });

    this.saveLock(process.cwd());
    pkg.installed = true;
    this.registry.register(pkg);

    EventManager.getInstance().emit(PackageEvents.PackageInstalled, { name: packageName, version: pkg.version }, "PackageManager");
    PackageLogger.success(`Successfully installed ${packageName}@${pkg.version}`);
  }

  async remove(packageName: string): Promise<void> {
    PackageLogger.log(`Removing ${packageName}...`);
    EventManager.getInstance().emit(PackageEvents.PackageRemoved, { name: packageName }, "PackageManager");

    await this.installer.uninstall(packageName, process.cwd());

    PackageLockManager.removePackage(this.lock, packageName);
    this.saveLock(process.cwd());

    const pkg = this.registry.get(packageName);
    if (pkg) {
      pkg.installed = false;
    }

    EventManager.getInstance().emit(PackageEvents.PackageRemoved, { name: packageName }, "PackageManager");
    PackageLogger.success(`Successfully removed ${packageName}`);
  }

  async update(packageName: string): Promise<void> {
    PackageLogger.log(`Updating ${packageName}...`);
    EventManager.getInstance().emit(PackageEvents.PackageUpdated, { name: packageName }, "PackageManager");

    const pkg = this.resolver.resolveLatest(packageName);
    if (!pkg) {
      throw new Error(`Package not found: ${packageName}`);
    }

    await this.remove(packageName);
    await this.install(packageName, pkg.version);

    PackageLogger.success(`Successfully updated ${packageName} to ${pkg.version}`);
  }

  list(): Package[] {
    return this.registry.getAll().filter((p) => p.installed);
  }

  search(keyword: string): Package[] {
    return this.registry.search(keyword);
  }

  info(packageName: string): Package | null {
    const pkg = this.registry.get(packageName);
    return pkg ?? null;
  }

  async publish(manifestPath: string, tarballPath: string): Promise<void> {
    await this.publisher.publish(manifestPath, tarballPath);
    EventManager.getInstance().emit(PackageEvents.PackagePublished, {}, "PackageManager");
  }

  validate(manifestPath: string): { valid: boolean; errors: string[]; warnings: string[] } {
    const content = fs.readFileSync(manifestPath, "utf8");
    const manifest = PackageManifestParser.parse(content);
    return this.validator.validateManifest(manifest);
  }

  cleanCache(): void {
    this.cache.clean();
    PackageLogger.success("Package cache cleaned");
  }

  getLock(): PackageLock {
    return this.lock;
  }
}
