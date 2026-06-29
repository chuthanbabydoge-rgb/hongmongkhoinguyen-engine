export type SchemaType = "string" | "number" | "boolean" | "object" | "array" | "any";

export interface SchemaProperty {
  type: SchemaType;
  required?: boolean;
  default?: unknown;
  enum?: unknown[];
  pattern?: RegExp;
  validator?: (value: unknown) => boolean | string;
  description?: string;
}

export interface ConfigurationSchema {
  [key: string]: SchemaProperty;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}
