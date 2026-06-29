import { Framework } from "./Framework.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class FrameworkValidator {
  validateFramework(framework: Framework): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!framework.id) {
      errors.push("Framework ID is required");
    }

    if (!framework.name) {
      errors.push("Framework name is required");
    }

    if (!framework.displayName) {
      warnings.push("Framework display name is recommended");
    }

    if (!framework.version) {
      errors.push("Framework version is required");
    }

    if (!framework.type) {
      errors.push("Framework type is required");
    }

    if (!framework.engine) {
      errors.push("Engine version requirement is required");
    }

    if (!framework.entry) {
      errors.push("Framework entry point is required");
    }

    if (framework.permissions.length === 0) {
      warnings.push("Framework has no permissions");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateManifest(manifest: unknown): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!manifest || typeof manifest !== "object") {
      errors.push("Manifest must be an object");
      return { valid: false, errors, warnings };
    }

    const m = manifest as Record<string, unknown>;

    if (!m.name) {
      errors.push("Manifest name is required");
    }

    if (!m.displayName) {
      warnings.push("Manifest display name is recommended");
    }

    if (!m.version) {
      errors.push("Manifest version is required");
    }

    if (!m.engine) {
      errors.push("Manifest engine version is required");
    }

    if (!m.type) {
      errors.push("Manifest type is required");
    }

    if (!m.entry) {
      errors.push("Manifest entry point is required");
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
