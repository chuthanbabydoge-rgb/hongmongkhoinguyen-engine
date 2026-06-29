import fs from "node:fs";
import { EntityMetadata, Transform } from "./Entity.js";

export interface EntityManifest {
  id: string;
  uuid: string;
  name: string;
  displayName: string;
  type: string;
  enabled: boolean;
  active: boolean;
  layer: string;
  tags: string[];
  transform: Transform;
  metadata?: Record<string, unknown>;
}

export class EntityManifestParser {
  static parse(filePath: string): EntityManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as EntityManifest;
    } catch (error) {
      console.error(`Failed to parse entity manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: EntityManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toMetadata(manifest: EntityManifest): EntityMetadata {
    return {
      id: manifest.id,
      uuid: manifest.uuid,
      name: manifest.name,
      displayName: manifest.displayName,
      type: manifest.type as any,
      enabled: manifest.enabled,
      active: manifest.active,
      layer: manifest.layer as any,
      tags: manifest.tags as any[],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
}
