import fs from "node:fs";
import path from "node:path";
import { Asset } from "./Asset.js";

export interface AssetBundleManifest {
  name: string;
  version: string;
  description?: string;
  assets: string[];
  dependencies?: string[];
  createdAt: number;
  checksum: string;
}

export class AssetBundle {
  private manifest: AssetBundleManifest;
  private assets = new Map<string, Buffer>();

  constructor(name: string, version: string) {
    this.manifest = {
      name,
      version,
      assets: [],
      createdAt: Date.now(),
      checksum: ""
    };
  }

  addAsset(uuid: string, data: Buffer): void {
    this.assets.set(uuid, data);
    if (!this.manifest.assets.includes(uuid)) {
      this.manifest.assets.push(uuid);
    }
  }

  removeAsset(uuid: string): void {
    this.assets.delete(uuid);
    this.manifest.assets = this.manifest.assets.filter((id) => id !== uuid);
  }

  getAsset(uuid: string): Buffer | undefined {
    return this.assets.get(uuid);
  }

  getManifest(): AssetBundleManifest {
    return { ...this.manifest };
  }

  async save(outputPath: string): Promise<void> {
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const manifestPath = path.join(outputPath, "manifest.json");
    fs.writeFileSync(manifestPath, JSON.stringify(this.manifest, null, 2));

    const assetsDir = path.join(outputPath, "assets");
    if (!fs.existsSync(assetsDir)) {
      fs.mkdirSync(assetsDir, { recursive: true });
    }

    for (const [uuid, data] of this.assets.entries()) {
      const assetPath = path.join(assetsDir, `${uuid}.bin`);
      fs.writeFileSync(assetPath, data);
    }
  }

  static async load(bundlePath: string): Promise<AssetBundle> {
    const manifestPath = path.join(bundlePath, "manifest.json");
    const manifestContent = fs.readFileSync(manifestPath, "utf8");
    const manifest = JSON.parse(manifestContent) as AssetBundleManifest;

    const bundle = new AssetBundle(manifest.name, manifest.version);
    bundle.manifest = manifest;

    const assetsDir = path.join(bundlePath, "assets");
    if (fs.existsSync(assetsDir)) {
      for (const uuid of manifest.assets) {
        const assetPath = path.join(assetsDir, `${uuid}.bin`);
        if (fs.existsSync(assetPath)) {
          const data = fs.readFileSync(assetPath);
          bundle.addAsset(uuid, data);
        }
      }
    }

    return bundle;
  }
}
