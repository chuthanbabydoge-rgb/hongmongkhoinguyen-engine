import { Asset } from "./Asset.js";
import { AssetType } from "./AssetTypes.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class AssetValidator {
  validateAsset(asset: Asset): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!asset.uuid) {
      errors.push("Asset UUID is required");
    } else if (!this.isValidUUID(asset.uuid)) {
      errors.push("Invalid UUID format");
    }

    if (!asset.name) {
      errors.push("Asset name is required");
    }

    if (!asset.displayName) {
      warnings.push("Asset display name is recommended");
    }

    if (!asset.version) {
      errors.push("Asset version is required");
    }

    if (!asset.type) {
      errors.push("Asset type is required");
    } else if (!this.isValidAssetType(asset.type)) {
      errors.push(`Invalid asset type: ${asset.type}`);
    }

    if (!asset.checksum) {
      warnings.push("Asset checksum is recommended for integrity verification");
    }

    if (!asset.hash) {
      warnings.push("Asset hash is recommended for deduplication");
    }

    if (asset.size <= 0) {
      errors.push("Asset size must be greater than 0");
    }

    if (asset.dependencies.length === 0) {
      warnings.push("Asset has no dependencies");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  private isValidUUID(uuid: string): boolean {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uuid);
  }

  private isValidAssetType(type: string): boolean {
    const validTypes: AssetType[] = [
      "image", "texture", "sprite", "material", "mesh", "model",
      "animation", "skeleton", "shader", "audio", "music", "voice",
      "video", "subtitle", "scene", "prefab", "world", "terrain",
      "map", "ui", "widget", "script", "font", "localization",
      "document", "spreadsheet", "presentation", "pdf", "dataset",
      "aimodel", "prompt", "workflow", "avatar", "nft", "land",
      "package", "plugin", "template", "framework", "custom"
    ];
    return validTypes.includes(type as AssetType);
  }
}
