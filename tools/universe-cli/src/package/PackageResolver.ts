import { Package } from "./Package.js";
import { PackageRegistry } from "./PackageRegistry.js";
import { PackageVersion } from "./PackageVersion.js";

export class PackageResolver {
  constructor(private readonly registry: PackageRegistry) {}

  resolve(packageName: string, versionRange?: string): Package | null {
    const pkg = this.registry.get(packageName);
    if (!pkg) {
      return null;
    }

    if (!versionRange) {
      return pkg;
    }

    if (PackageVersion.satisfies(pkg.version, versionRange)) {
      return pkg;
    }

    return null;
  }

  resolveLatest(packageName: string): Package | null {
    const packages = this.registry.getAll().filter((p) => p.name === packageName);
    if (packages.length === 0) {
      return null;
    }

    return packages.sort((a, b) => PackageVersion.compare(b.version, a.version))[0];
  }

  resolveAll(packageName: string): Package[] {
    return this.registry.getAll().filter((p) => p.name === packageName);
  }
}
