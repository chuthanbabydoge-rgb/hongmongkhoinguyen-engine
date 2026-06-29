import { BaseAssetSDK, AssetImporter } from "./AssetAPI.js";
import { AssetManifest } from "./AssetManifest.js";
import { AssetManifestParser } from "./AssetManifest.js";
import fs from "node:fs";
import path from "node:path";

export class AssetImporterManager extends BaseAssetSDK {
  async import(filePath: string, outputPath: string): Promise<AssetManifest | null> {
    const ext = path.extname(filePath).toLowerCase();
    const importer = this.getImporters().find((imp) =>
      imp.supportedExtensions.includes(ext)
    );

    if (!importer) {
      console.error(`No importer found for file: ${filePath}`);
      return null;
    }

    const data = await importer.import(filePath);
    const manifest = this.createManifest(filePath, outputPath);
    
    const manifestPath = path.join(outputPath, "hmk-asset.json");
    fs.mkdirSync(outputPath, { recursive: true });
    fs.writeFileSync(manifestPath, AssetManifestParser.stringify(manifest));

    return manifest;
  }

  private createManifest(source: string, output: string): AssetManifest {
    const basename = path.basename(source, path.extname(source));
    return {
      id: basename.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      name: basename,
      type: "custom",
      version: "1.0.0",
      author: "HongMongKhoiNguyen",
      source,
      output,
      compression: "default",
      platform: "all"
    };
  }
}
