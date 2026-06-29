import fs from "node:fs";
import path from "node:path";
import { FrameworkRegistry } from "./FrameworkRegistry.js";
import { Framework } from "./Framework.js";
import { ModuleRegistry } from "../modules/ModuleRegistry.js";
import { ModuleInstaller } from "../modules/ModuleInstaller.js";

export class FrameworkInstaller {
  constructor(private readonly frameworkRegistry: FrameworkRegistry, private readonly moduleRegistry: ModuleRegistry) {}

  install(frameworkId: string, projectRoot: string): void {
    const framework = this.frameworkRegistry.find(frameworkId);
    if (!framework) {
      throw new Error(`Framework not found: ${frameworkId}`);
    }

    const manifest = this.projectManifest(projectRoot);
    const installedFramework = manifest.framework;
    if (installedFramework && installedFramework !== frameworkId) {
      throw new Error(`A framework is already installed: ${installedFramework}`);
    }

    if (installedFramework === frameworkId) {
      throw new Error(`Framework already installed: ${frameworkId}`);
    }

    const moduleInstaller = new ModuleInstaller(this.moduleRegistry);
    for (const moduleId of framework.modules) {
      if (!moduleInstaller.isInstalled(moduleId, projectRoot)) {
        moduleInstaller.install(moduleId, projectRoot);
      }
    }

    framework.install(projectRoot);
    framework.postInstall(projectRoot);
  }

  uninstall(frameworkId: string, projectRoot: string): void {
    const manifest = this.projectManifest(projectRoot);
    if (manifest.framework !== frameworkId) {
      throw new Error(`Framework not installed: ${frameworkId}`);
    }

    const framework = this.frameworkRegistry.find(frameworkId);
    if (!framework) {
      throw new Error(`Framework not found: ${frameworkId}`);
    }

    const installedModules = new Set((manifest.modules ?? []) as string[]);
    const remainingModules = Array.from(installedModules).filter((moduleId) => !framework.modules.includes(moduleId));
    manifest.modules = remainingModules;
    manifest.framework = undefined;
    fs.writeFileSync(path.join(projectRoot, "hongmeng.json"), JSON.stringify(manifest, null, 2), "utf8");

    const frameworkDir = path.join(projectRoot, "frameworks", framework.id);
    if (fs.existsSync(frameworkDir)) {
      fs.rmSync(frameworkDir, { recursive: true, force: true });
    }
  }

  info(frameworkId: string): Framework | undefined {
    return this.frameworkRegistry.find(frameworkId);
  }

  list(): Framework[] {
    return this.frameworkRegistry.list();
  }

  private projectManifest(projectRoot: string): { framework?: string; modules?: string[] } {
    const manifestPath = path.join(projectRoot, "hongmeng.json");
    if (!fs.existsSync(manifestPath)) {
      return { modules: [] };
    }
    return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  }
}
