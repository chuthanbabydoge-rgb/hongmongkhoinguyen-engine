import { Material } from "./Material.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class MaterialValidator {
  validate(material: Material): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!material.id) {
      errors.push("Material ID is required");
    }

    if (!material.name) {
      errors.push("Material name is required");
    }

    if (!material.type) {
      errors.push("Material type is required");
    }

    if (!material.shader) {
      errors.push("Material shader is required");
    }

    if (!material.parameters) {
      warnings.push("Material parameters are missing");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateParameters(parameters: Record<string, unknown>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (typeof parameters !== "object") {
      errors.push("Parameters must be an object");
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
