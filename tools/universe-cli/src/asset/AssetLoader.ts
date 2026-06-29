import fs from "node:fs";
import path from "node:path";
import { Asset } from "./Asset.js";
import { AssetRegistry } from "./AssetRegistry.js";
import { AssetManifestParser } from "./AssetManifest.js";

export class AssetLoader {
  constructor(private readonly assetRoot: string) {}

  async loadAll(): Promise<AssetRegistry> {
    const registry = new AssetRegistry();
    const assetDirs = this.findAssetDirectories();

    for (const dir of assetDirs) {
      const manifestPath = path.join(dir, "hmk-asset.json");
      if (fs.existsSync(manifestPath)) {
        const manifest = AssetManifestParser.parse(manifestPath);
        if (manifest) {
          const asset = this.createAssetFromManifest(manifest);
          if (asset) {
            registry.register(asset);
          }
        }
      }
    }

    return registry;
  }

  private findAssetDirectories(): string[] {
    const dirs: string[] = [];
    if (!fs.existsSync(this.assetRoot)) {
      return dirs;
    }

    const entries = fs.readdirSync(this.assetRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        dirs.push(path.join(this.assetRoot, entry.name));
      }
    }

    return dirs;
  }

  private createAssetFromManifest(manifest: unknown): Asset | null {
    return null;
  }
}
