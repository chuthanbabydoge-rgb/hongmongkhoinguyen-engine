import { ConfigurationData } from "./Configuration.js";
import { ConfigurationSchema, ValidationResult, SchemaProperty } from "./ConfigurationSchema.js";

export class ConfigurationValidator {
  validate(data: ConfigurationData, schema: ConfigurationSchema): ValidationResult {
    const errors: string[] = [];

    for (const [key, property] of Object.entries(schema)) {
      const value = data[key];

      if (property.required && value === undefined) {
        errors.push(`Required field '${key}' is missing`);
        continue;
      }

      if (value === undefined && property.default !== undefined) {
        data[key] = property.default;
        continue;
      }

      if (value !== undefined) {
        const typeError = this.validateType(key, value, property);
        if (typeError) {
          errors.push(typeError);
        }

        const enumError = this.validateEnum(key, value, property);
        if (enumError) {
          errors.push(enumError);
        }

        const patternError = this.validatePattern(key, value, property);
        if (patternError) {
          errors.push(patternError);
        }

        const customError = this.validateCustom(key, value, property);
        if (customError) {
          errors.push(customError);
        }
      }
    }

    return { valid: errors.length === 0, errors };
  }

  private validateType(key: string, value: unknown, property: SchemaProperty): string | null {
    if (property.type === "any") return null;

    const actualType = Array.isArray(value) ? "array" : typeof value;
    if (actualType !== property.type) {
      return `Field '${key}' must be of type '${property.type}', got '${actualType}'`;
    }
    return null;
  }

  private validateEnum(key: string, value: unknown, property: SchemaProperty): string | null {
    if (property.enum && !property.enum.includes(value)) {
      return `Field '${key}' must be one of: ${property.enum.join(", ")}`;
    }
    return null;
  }

  private validatePattern(key: string, value: unknown, property: SchemaProperty): string | null {
    if (property.pattern && typeof value === "string" && !property.pattern.test(value)) {
      return `Field '${key}' does not match the required pattern`;
    }
    return null;
  }

  private validateCustom(key: string, value: unknown, property: SchemaProperty): string | null {
    if (property.validator) {
      const result = property.validator(value);
      if (result === false) {
        return `Field '${key}' failed custom validation`;
      }
      if (typeof result === "string") {
        return `Field '${key}': ${result}`;
      }
    }
    return null;
  }
}
