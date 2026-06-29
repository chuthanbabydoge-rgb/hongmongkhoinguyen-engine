import { Asset, AssetMetadata } from "./Asset.js";

export class AssetFactory {
  static create(metadata: AssetMetadata): Asset {
    return {
      ...metadata,
      validate(): boolean {
        return !!this.id && !!this.name && !!this.type;
      },
      async compile(): Promise<boolean> {
        return true;
      },
      async optimize(): Promise<boolean> {
        return true;
      }
    };
  }
}
