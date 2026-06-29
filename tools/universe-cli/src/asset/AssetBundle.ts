import { AssetBundle as IAssetBundle } from "./AssetAPI.js";
import fs from "node:fs";
import path from "node:path";

export class AssetBundleManager {
  private bundles = new Map<string, IAssetBundle>();

  create(name: string, assets: string[], compression = "default"): IAssetBundle {
    const bundle: IAssetBundle = { name, assets, compression };
    this.bundles.set(name, bundle);
    return bundle;
  }

  remove(name: string): void {
    this.bundles.delete(name);
  }

  get(name: string): IAssetBundle | undefined {
    return this.bundles.get(name);
  }

  list(): IAssetBundle[] {
    return Array.from(this.bundles.values());
  }

  async build(name: string, outputPath: string): Promise<boolean> {
    const bundle = this.bundles.get(name);
    if (!bundle) {
      return false;
    }

    const bundlePath = path.join(outputPath, `${name}.bundle`);
    const data = JSON.stringify(bundle, null, 2);
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(bundlePath, data);

    return true;
  }
}
