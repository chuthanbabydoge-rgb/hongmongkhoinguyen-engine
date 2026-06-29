export type AssetLocationType = "local" | "remote" | "bundle" | "cache";

export interface AssetLocation {
  type: AssetLocationType;
  path: string;
  url?: string;
  bundleId?: string;
  cacheKey?: string;
}

export class AssetLocationFactory {
  static local(path: string): AssetLocation {
    return { type: "local", path };
  }

  static remote(url: string, path?: string): AssetLocation {
    return { type: "remote", path: path ?? url, url };
  }

  static bundle(bundleId: string, path: string): AssetLocation {
    return { type: "bundle", bundleId, path };
  }

  static cache(cacheKey: string, path: string): AssetLocation {
    return { type: "cache", cacheKey, path };
  }
}
