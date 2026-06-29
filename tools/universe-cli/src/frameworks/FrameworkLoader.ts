import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { FrameworkRegistry } from "./FrameworkRegistry.js";
import { Framework } from "./Framework.js";

export class FrameworkLoader {
  constructor(private readonly roots: string[]) {}

  async loadAll(): Promise<FrameworkRegistry> {
    const registry = new FrameworkRegistry();
    for (const root of this.paths()) {
      if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
        continue;
      }

      for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
        if (!entry.isDirectory()) {
          continue;
        }

        const frameworkDir = path.join(root, entry.name);
        const candidate = this.findFrameworkFile(frameworkDir);
        if (!candidate) {
          continue;
        }

        const loaded = await this.importFramework(candidate);
        if (loaded) {
          registry.register(loaded);
        }
      }
    }
    return registry;
  }

  private paths(): string[] {
    return this.roots.map((root) => path.resolve(root));
  }

  private findFrameworkFile(frameworkDir: string): string | undefined {
    const candidates = ["index.ts", "index.js", "framework.ts", "framework.js"];
    for (const candidate of candidates) {
      const candidatePath = path.join(frameworkDir, candidate);
      if (fs.existsSync(candidatePath)) {
        return candidatePath;
      }
    }
    return undefined;
  }

  private async importFramework(frameworkPath: string): Promise<Framework | undefined> {
    const imported = await import(pathToFileURL(frameworkPath).href);
    const FrameworkClass = imported.default ?? imported.Framework;
    if (!FrameworkClass) {
      return undefined;
    }
    const instance = new FrameworkClass();
    if (!instance.id || typeof instance.install !== "function") {
      return undefined;
    }
    return instance;
  }
}
