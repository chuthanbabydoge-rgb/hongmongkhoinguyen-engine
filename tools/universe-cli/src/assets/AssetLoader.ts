import { Asset } from "./Asset.js";
import { AssetCache } from "./AssetCache.js";

export class AssetLoader {
  constructor(private readonly cache: AssetCache) {}

  async load(uuid: string): Promise<Buffer | null> {
    const cached = this.cache.get(uuid);
    if (cached) {
      return cached;
    }
    return null;
  }

  async loadBatch(uuids: string[]): Promise<Map<string, Buffer>> {
    const result = new Map<string, Buffer>();
    
    for (const uuid of uuids) {
      const data = await this.load(uuid);
      if (data) {
        result.set(uuid, data);
      }
    }

    return result;
  }
}
