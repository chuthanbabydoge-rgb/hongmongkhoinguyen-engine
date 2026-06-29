import { Asset } from "./Asset.js";
import { AssetManifest } from "./AssetManifest.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class AssetValidator {
  validateAsset(asset: Asset): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!asset.id) {
      errors.push("Asset ID is required");
    }

    if (!asset.name) {
      errors.push("Asset name is required");
    }

    if (!asset.type) {
      errors.push("Asset type is required");
    }

    if (!asset.version) {
      errors.push("Asset version is required");
    }

    if (!asset.author) {
      errors.push("Asset author is required");
    }

    if (!asset.source) {
      errors.push("Asset source is required");
    }

    if (!asset.output) {
      errors.push("Asset output is required");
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

    if (!m.id) {
      errors.push("Manifest ID is required");
    }

    if (!m.name) {
      errors.push("Manifest name is required");
    }

    if (!m.type) {
      errors.push("Manifest type is required");
    }

    if (!m.version) {
      errors.push("Manifest version is required");
    }

    if (!m.author) {
      errors.push("Manifest author is required");
    }

    if (!m.source) {
      errors.push("Manifest source is required");
    }

    if (!m.output) {
      errors.push("Manifest output is required");
    }

    return { valid: errors.length === 0, errors, warnings };
  }
}
