import fs from "node:fs";
import { WorldMetadata, WorldSettings, WorldEnvironment } from "./World.js";

export interface WorldManifest {
  id: string;
  name: string;
  displayName: string;
  version: string;
  author: string;
  description?: string;
  settings: WorldSettings;
  environment: WorldEnvironment;
  metadata?: Record<string, unknown>;
}

export class WorldManifestParser {
  static parse(filePath: string): WorldManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as WorldManifest;
    } catch (error) {
      console.error(`Failed to parse world manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: WorldManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toMetadata(manifest: WorldManifest): WorldMetadata {
    return {
      id: manifest.id,
      name: manifest.name,
      displayName: manifest.displayName,
      version: manifest.version,
      author: manifest.author,
      description: manifest.description,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
}
