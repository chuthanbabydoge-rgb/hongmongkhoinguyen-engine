import { Asset } from "./Asset.js";

export class AssetResolver {
  private assets = new Map<string, Asset>();

  register(asset: Asset): void {
    this.assets.set(asset.id, asset);
  }

  resolve(id: string): Asset | undefined {
    return this.assets.get(id);
  }

  resolveByPath(path: string): Asset | undefined {
    for (const asset of this.assets.values()) {
      if (asset.source === path || asset.output === path) {
        return asset;
      }
    }
    return undefined;
  }

  clear(): void {
    this.assets.clear();
  }
}
