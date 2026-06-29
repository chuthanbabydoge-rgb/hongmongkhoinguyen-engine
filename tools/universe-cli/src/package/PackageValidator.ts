import { PackageManifest, PackageManifestParser } from "./PackageManifest.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class PackageValidator {
  validateManifest(manifest: PackageManifest): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!manifest.name) {
      errors.push("Package name is required");
    } else if (!this.isValidPackageName(manifest.name)) {
      errors.push(`Invalid package name: ${manifest.name}`);
    }

    if (!manifest.version) {
      errors.push("Package version is required");
    } else if (!this.isValidVersion(manifest.version)) {
      errors.push(`Invalid version format: ${manifest.version}`);
    }

    if (!manifest.type) {
      errors.push("Package type is required");
    }

    if (!manifest.description) {
      warnings.push("Package description is recommended");
    }

    if (!manifest.author) {
      warnings.push("Package author is recommended");
    }

    if (!manifest.license) {
      warnings.push("Package license is recommended");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  private isValidPackageName(name: string): boolean {
    return /^@[a-z0-9-]+\/[a-z0-9-]+$|^[a-z0-9-]+$/.test(name);
  }

  private isValidVersion(version: string): boolean {
    return /^\d+\.\d+\.\d+(-.+)?$/.test(version);
  }

  validateDependencies(manifest: PackageManifest): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    const allDeps = {
      ...manifest.dependencies,
      ...manifest.devDependencies,
      ...manifest.peerDependencies,
      ...manifest.optionalDependencies
    };

    for (const [name, version] of Object.entries(allDeps)) {
      if (!this.isValidPackageName(name)) {
        errors.push(`Invalid dependency name: ${name}`);
      } else if (!this.isValidVersionRange(version)) {
        errors.push(`Invalid version range for ${name}: ${version}`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  private isValidVersionRange(range: string): boolean {
    return /^[\^~<>]=?\d+\.\d+\.\d+(-.+)?$|^\d+\.\d+\.\d+(-.+)?$/.test(range);
  }
}
