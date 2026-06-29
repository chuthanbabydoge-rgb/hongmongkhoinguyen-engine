import fs from "node:fs";
import path from "node:path";
import { SceneMetadata, SceneSettings } from "./Scene.js";

export interface SceneManifest {
  id: string;
  name: string;
  version: string;
  author: string;
  description?: string;
  settings: SceneSettings;
  metadata?: Record<string, unknown>;
}

export class SceneManifestParser {
  static parse(filePath: string): SceneManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as SceneManifest;
    } catch (error) {
      console.error(`Failed to parse scene manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: SceneManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toMetadata(manifest: SceneManifest): SceneMetadata {
    return {
      id: manifest.id,
      name: manifest.name,
      version: manifest.version,
      author: manifest.author,
      description: manifest.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
}
