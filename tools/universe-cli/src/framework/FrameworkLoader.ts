import fs from "node:fs";
import path from "node:path";
import { Framework } from "./Framework.js";
import { FrameworkManifestParser, FrameworkManifest } from "./FrameworkManifest.js";

export class FrameworkLoader {
  constructor(private readonly frameworkRoot: string) {}

  load(frameworkPath: string): Framework | null {
    const manifestPath = path.join(frameworkPath, "hmk-framework.json");
    if (!fs.existsSync(manifestPath)) {
      return null;
    }

    const manifest = FrameworkManifestParser.parse(manifestPath);
    if (!manifest) {
      return null;
    }

    return FrameworkManifestParser.toFramework(manifest, manifestPath);
  }

  loadAll(): Framework[] {
    const frameworks: Framework[] = [];

    if (!fs.existsSync(this.frameworkRoot)) {
      return frameworks;
    }

    const entries = fs.readdirSync(this.frameworkRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        const frameworkPath = path.join(this.frameworkRoot, entry.name);
        const framework = this.load(frameworkPath);
        if (framework) {
          frameworks.push(framework);
        }
      }
    }

    return frameworks;
  }

  async loadAPI(framework: Framework): Promise<unknown> {
    const entryPath = path.join(this.frameworkRoot, framework.id, framework.entry);
    if (!fs.existsSync(entryPath)) {
      return null;
    }

    try {
      const module = await import(entryPath);
      return module.default ?? module;
    } catch (error) {
      console.error(`Failed to load framework API: ${(error as Error).message}`);
      return null;
    }
  }
}
