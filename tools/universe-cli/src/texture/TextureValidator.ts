import { Texture } from "./Texture.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class TextureValidator {
  validate(texture: Texture): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!texture.id) {
      errors.push("Texture ID is required");
    }

    if (!texture.name) {
      errors.push("Texture name is required");
    }

    if (!texture.type) {
      errors.push("Texture type is required");
    }

    if (!texture.format) {
      errors.push("Texture format is required");
    }

    if (texture.width <= 0 || texture.height <= 0) {
      errors.push("Texture dimensions must be positive");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateFormat(format: string): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    const validFormats = ["PNG", "JPG", "JPEG", "DDS", "KTX", "KTX2", "TGA", "BMP", "EXR", "HDR", "WEBP", "ASTC", "BC1", "BC3", "BC5", "BC7", "ETC2", "PVRTC"];
    if (!validFormats.includes(format)) {
      errors.push(`Invalid format: ${format}`);
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
