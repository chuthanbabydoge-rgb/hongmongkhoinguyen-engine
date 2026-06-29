import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ModuleRegistry } from "./ModuleRegistry.js";
import { Module } from "./Module.js";

export class ModuleLoader {
  constructor(private readonly roots: string[]) {}

  async loadAll(): Promise<ModuleRegistry> {
    const registry = new ModuleRegistry();
    for (const root of this.paths()) {
      if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
        continue;
      }

      for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
        if (!entry.isDirectory()) {
          continue;
        }

        const moduleDir = path.join(root, entry.name);
        const candidate = this.findModuleFile(moduleDir);
        if (!candidate) {
          continue;
        }

        const loaded = await this.importModule(candidate);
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

  private findModuleFile(moduleDir: string): string | undefined {
    const candidates = ["index.ts", "index.js", "module.ts", "module.js"];
    for (const candidate of candidates) {
      const candidatePath = path.join(moduleDir, candidate);
      if (fs.existsSync(candidatePath)) {
        return candidatePath;
      }
    }
    return undefined;
  }

  private async importModule(modulePath: string): Promise<Module | undefined> {
    const imported = await import(pathToFileURL(modulePath).href);
    const ModuleClass = imported.default ?? imported.Module;
    if (!ModuleClass) {
      return undefined;
    }
    const instance = new ModuleClass();
    if (!instance.id || typeof instance.install !== "function") {
      return undefined;
    }
    return instance;
  }
}
