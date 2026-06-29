import { Asset } from "./Asset.js";

export class AssetSerializer {
  static serialize(asset: Asset): string {
    return JSON.stringify(asset, null, 2);
  }

  static deserialize(data: string): Asset {
    return JSON.parse(data) as Asset;
  }

  static serializeBatch(assets: Asset[]): string {
    return JSON.stringify(assets, null, 2);
  }

  static deserializeBatch(data: string): Asset[] {
    return JSON.parse(data) as Asset[];
  }
}
