import path from "node:path";
import { fileURLToPath } from "node:url";
import { ModuleRegistry } from "./ModuleRegistry.js";
import { ModuleInstaller } from "./ModuleInstaller.js";
import { ModuleLoader } from "./ModuleLoader.js";
import { BuiltInModules } from "./builtin/BuiltInModules.js";
import { Module } from "./Module.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../../..");

export class ModuleManager {
  readonly registry = new ModuleRegistry();
  readonly installer = new ModuleInstaller(this.registry);

  private constructor() {}

  static async create(): Promise<ModuleManager> {
    const manager = new ModuleManager();
    const loader = new ModuleLoader([
      path.join(repoRoot, "modules"),
      path.join(repoRoot, "plugins", "modules")
    ]);
    const externalRegistry = await loader.loadAll();

    for (const module of BuiltInModules) {
      manager.registry.register(module);
    }

    for (const module of externalRegistry.list()) {
      if (!manager.registry.has(module.id)) {
        manager.registry.register(module);
      }
    }

    return manager;
  }

  listAvailable(): Module[] {
    return this.registry.list();
  }

  listInstalled(projectRoot: string): string[] {
    return this.installer.list(projectRoot);
  }

  install(moduleId: string, projectRoot: string): void {
    this.installer.install(moduleId, projectRoot);
  }

  remove(moduleId: string, projectRoot: string): void {
    this.installer.uninstall(moduleId, projectRoot);
  }

  info(moduleId: string): Module | undefined {
    return this.registry.find(moduleId);
  }
}
