import { AssetCache as IAssetCache } from "./AssetAPI.js";

export class AssetCacheManager {
  private cache = new Map<string, IAssetCache>();

  store(key: string, data: unknown): void {
    this.cache.set(key, {
      key,
      data,
      timestamp: Date.now()
    });
  }

  restore(key: string): unknown | undefined {
    const entry = this.cache.get(key);
    return entry?.data;
  }

  exists(key: string): boolean {
    return this.cache.has(key);
  }

  clear(): void {
    this.cache.clear();
  }

  remove(key: string): void {
    this.cache.delete(key);
  }

  size(): number {
    return this.cache.size;
  }
}
