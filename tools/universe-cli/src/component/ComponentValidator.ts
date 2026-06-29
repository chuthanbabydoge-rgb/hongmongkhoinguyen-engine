import { Component } from "./Component.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class ComponentValidator {
  validate(component: Component): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!component.id) {
      errors.push("Component ID is required");
    }

    if (!component.type) {
      errors.push("Component type is required");
    }

    if (typeof component.enabled !== "boolean") {
      errors.push("Component enabled must be a boolean");
    }

    if (!component.data) {
      warnings.push("Component data is empty");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateData(component: Component, schema: Record<string, { type: string; required: boolean }>): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    for (const [field, spec] of Object.entries(schema)) {
      if (spec.required && !(field in component.data)) {
        errors.push(`Required field '${field}' is missing`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
