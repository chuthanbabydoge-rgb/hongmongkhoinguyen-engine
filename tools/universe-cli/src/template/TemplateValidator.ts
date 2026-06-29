import { Template } from "./Template.js";
import { TemplateManifest } from "./TemplateManifest.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class TemplateValidator {
  validateTemplate(template: Template): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!template.id) {
      errors.push("Template ID is required");
    }

    if (!template.name) {
      errors.push("Template name is required");
    }

    if (!template.description) {
      warnings.push("Template description is recommended");
    }

    if (!template.version) {
      errors.push("Template version is required");
    }

    if (!template.author) {
      errors.push("Template author is required");
    }

    if (!template.category) {
      errors.push("Template category is required");
    }

    if (typeof template.create !== "function") {
      errors.push("Template create method is required");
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

    if (!m.type) {
      errors.push("Manifest type is required");
    }

    if (!m.framework) {
      errors.push("Manifest framework is required");
    }

    if (!m.engine) {
      errors.push("Manifest engine version is required");
    }

    if (!m.author) {
      errors.push("Manifest author is required");
    }

    if (!m.description) {
      warnings.push("Manifest description is recommended");
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
