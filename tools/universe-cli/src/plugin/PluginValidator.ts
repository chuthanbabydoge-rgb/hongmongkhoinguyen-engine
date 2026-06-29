import { PluginManifest } from "./PluginManifest.js";
import { PluginPermission } from "./Plugin.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class PluginValidator {
  validateManifest(manifest: PluginManifest): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!manifest.name) {
      errors.push("Plugin name is required");
    } else if (!this.isValidPluginName(manifest.name)) {
      errors.push(`Invalid plugin name: ${manifest.name}`);
    }

    if (!manifest.version) {
      errors.push("Plugin version is required");
    } else if (!this.isValidVersion(manifest.version)) {
      errors.push(`Invalid version format: ${manifest.version}`);
    }

    if (!manifest.engine) {
      errors.push("Engine version requirement is required");
    }

    if (!manifest.main) {
      errors.push("Main entry point is required");
    }

    if (!manifest.permissions || manifest.permissions.length === 0) {
      warnings.push("No permissions requested - plugin may not function properly");
    }

    for (const permission of manifest.permissions ?? []) {
      if (!this.isValidPermission(permission)) {
        errors.push(`Invalid permission: ${permission}`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  private isValidPluginName(name: string): boolean {
    return /^@[a-z0-9-]+\/[a-z0-9-]+$|^[a-z0-9-]+$/.test(name);
  }

  private isValidVersion(version: string): boolean {
    return /^\d+\.\d+\.\d+(-.+)?$/.test(version);
  }

  private isValidPermission(permission: string): boolean {
    const validPermissions: PluginPermission[] = [
      "filesystem",
      "network",
      "workspace",
      "runtime",
      "event",
      "configuration",
      "package",
      "storage"
    ];
    return validPermissions.includes(permission as PluginPermission);
  }
}
