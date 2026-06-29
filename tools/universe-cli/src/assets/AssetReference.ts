import { AssetType } from "./AssetTypes.js";

export interface AssetReference {
  uuid: string;
  name: string;
  type: AssetType;
  version: string;
}

export class AssetReferenceFactory {
  static create(uuid: string, name: string, type: AssetType, version: string): AssetReference {
    return { uuid, name, type, version };
  }

  static fromAsset(asset: { uuid: string; name: string; type: AssetType; version: string }): AssetReference {
    return {
      uuid: asset.uuid,
      name: asset.name,
      type: asset.type,
      version: asset.version
    };
  }
}
