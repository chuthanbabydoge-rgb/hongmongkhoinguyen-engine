export class ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];

  constructor() {
    this.valid = true;
    this.errors = [];
    this.warnings = [];
  }

  addError(message: string): void {
    this.valid = false;
    this.errors.push(message);
  }

  addWarning(message: string): void {
    this.warnings.push(message);
  }

  isValid(): boolean {
    return this.valid;
  }

  getErrors(): string[] {
    return this.errors;
  }

  getWarnings(): string[] {
    return this.warnings;
  }
}

export class ReplicationValidator {
  validateEntity(id: string): ValidationResult {
    const result = new ValidationResult();
    if (!id || id.trim() === "") {
      result.addError("Entity ID cannot be empty");
    }
    return result;
  }

  validateComponent(id: string, type: string): ValidationResult {
    const result = new ValidationResult();
    if (!id || id.trim() === "") {
      result.addError("Component ID cannot be empty");
    }
    if (!type || type.trim() === "") {
      result.addError("Component type cannot be empty");
    }
    return result;
  }

  validateRule(id: string, componentType: string): ValidationResult {
    const result = new ValidationResult();
    if (!id || id.trim() === "") {
      result.addError("Rule ID cannot be empty");
    }
    if (!componentType || componentType.trim() === "") {
      result.addError("Component type cannot be empty");
    }
    return result;
  }
}
