import { System } from "./System.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class SystemValidator {
  validate(system: System): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!system.id) {
      errors.push("System ID is required");
    }

    if (!system.name) {
      errors.push("System name is required");
    }

    if (typeof system.priority !== "number") {
      errors.push("System priority must be a number");
    }

    if (typeof system.enabled !== "boolean") {
      errors.push("System enabled must be a boolean");
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
