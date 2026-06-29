import { Asset } from "./Asset.js";

export class AssetSerializer {
  serialize(asset: Asset): string {
    return JSON.stringify(asset, null, 2);
  }

  deserialize(data: string): Asset | null {
    try {
      return JSON.parse(data) as Asset;
    } catch (error) {
      console.error(`Failed to deserialize asset: ${(error as Error).message}`);
      return null;
    }
  }
}
