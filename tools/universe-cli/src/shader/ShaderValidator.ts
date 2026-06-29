import { Shader } from "./Shader.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class ShaderValidator {
  validate(shader: Shader): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!shader.id) {
      errors.push("Shader ID is required");
    }

    if (!shader.name) {
      errors.push("Shader name is required");
    }

    if (!shader.stage) {
      errors.push("Shader stage is required");
    }

    if (!shader.language) {
      errors.push("Shader language is required");
    }

    if (!shader.source) {
      warnings.push("Shader source is empty");
    }

    if (!shader.entryPoint) {
      warnings.push("Entry point not specified, using default");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateSource(source: string, language: string): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!source || source.trim().length === 0) {
      errors.push("Source code is empty");
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
