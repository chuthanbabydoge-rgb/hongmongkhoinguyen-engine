import fs from "node:fs";
import path from "node:path";
import { Template } from "./Template.js";

export interface TemplateManifest {
  name: string;
  displayName: string;
  version: string;
  type: string;
  framework: string;
  engine: string;
  author: string;
  description: string;
  permissions: string[];
}

export type TemplateType = "game" | "mmorpg" | "fps" | "moba" | "sandbox" | "survival" | "education" | "business" | "social" | "ecommerce" | "streaming" | "vr" | "ar" | "mr" | "xr" | "digitaltwin" | "metaverse" | "simulator" | "aiagent" | "mobile" | "desktop" | "web" | "service" | "library" | "blank" | "custom";

export class TemplateManifestParser {
  static parse(filePath: string): TemplateManifest | null {
    try {
      const content = fs.readFileSync(filePath, "utf8");
      return JSON.parse(content) as TemplateManifest;
    } catch (error) {
      console.error(`Failed to parse template manifest: ${(error as Error).message}`);
      return null;
    }
  }

  static stringify(manifest: TemplateManifest): string {
    return JSON.stringify(manifest, null, 2);
  }
}
