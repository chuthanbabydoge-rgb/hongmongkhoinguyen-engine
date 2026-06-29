import fs from "node:fs";
import path from "node:path";
import { AssetMetadata, AssetType } from "./Asset.js";

export interface AssetManifest {
  id: string;
  name: string;
  type: AssetType;
  version: string;
  author: string;
  description?: string;
  source: string;
  output: string;
  compression: string;
  platform: string;
  tags?: string[];
  dependencies?: string[];
}

export class AssetManifestParser {
  static parse(filePath: string): AssetManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as AssetManifest;
    } catch (error) {
      console.error(`Failed to parse asset manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: AssetManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toMetadata(manifest: AssetManifest): AssetMetadata {
    return {
      id: manifest.id,
      name: manifest.name,
      type: manifest.type,
      version: manifest.version,
      author: manifest.author,
      description: manifest.description,
      tags: manifest.tags ?? [],
      source: manifest.source,
      output: manifest.output,
      compression: manifest.compression,
      platform: manifest.platform,
      dependencies: manifest.dependencies ?? [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
}
