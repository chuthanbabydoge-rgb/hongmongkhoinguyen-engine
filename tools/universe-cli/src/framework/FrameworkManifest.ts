import fs from "node:fs";
import path from "node:path";
import { Framework } from "./Framework.js";

export interface FrameworkManifest {
  name: string;
  displayName: string;
  version: string;
  engine: string;
  type: FrameworkType;
  author?: string;
  entry: string;
  dependencies?: Record<string, string>;
  permissions?: string[];
}

export type FrameworkType = "game" | "mmorpg" | "fps" | "moba" | "sandbox" | "survival" | "education" | "ecommerce" | "ai" | "social" | "business" | "streaming" | "vr" | "ar" | "xr" | "digitaltwin" | "metaverse" | "simulator" | "mobile" | "desktop" | "web" | "custom";

export class FrameworkManifestParser {
  static parse(filePath: string): FrameworkManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as FrameworkManifest;
    } catch (error) {
      console.error(`Failed to parse framework manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: FrameworkManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toFramework(manifest: FrameworkManifest, manifestPath: string): Framework {
    return {
      id: manifest.name,
      name: manifest.name,
      displayName: manifest.displayName,
      version: manifest.version,
      type: manifest.type,
      author: manifest.author,
      description: "",
      engine: manifest.engine,
      entry: manifest.entry,
      dependencies: manifest.dependencies ?? {},
      permissions: (manifest.permissions ?? []) as any,
      state: "created",
      enabled: true
    };
  }
}
