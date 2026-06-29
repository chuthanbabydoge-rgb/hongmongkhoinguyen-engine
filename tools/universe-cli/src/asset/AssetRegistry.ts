import { Asset } from "./Asset.js";

export class AssetRegistry {
  private assets = new Map<string, Asset>();

  register(asset: Asset): void {
    this.assets.set(asset.id, asset);
  }

  unregister(assetId: string): void {
    this.assets.delete(assetId);
  }

  find(assetId: string): Asset | undefined {
    return this.assets.get(assetId);
  }

  list(): Asset[] {
    return Array.from(this.assets.values());
  }

  exists(assetId: string): boolean {
    return this.assets.has(assetId);
  }

  clear(): void {
    this.assets.clear();
  }
}
