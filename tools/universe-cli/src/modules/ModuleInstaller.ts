import fs from "node:fs";
import path from "node:path";
import { EventEmitter } from "events";
import { ModuleRegistry } from "./ModuleRegistry.js";
import { Module } from "./Module.js";
import { Lifecycle, LifecycleStatus } from "../lifecycle/Lifecycle.js";

export class ModuleInstaller extends EventEmitter implements Lifecycle {
  protected state: LifecycleStatus["state"] = "loaded";

  constructor(private readonly registry: ModuleRegistry) {
    super();
  }

  install(moduleId: string, projectRoot: string): void {
    const module = this.registry.find(moduleId);
    if (!module) {
      throw new Error(`Module not found: ${moduleId}`);
    }

    const installed = this.installedModules(projectRoot);
    if (installed.has(moduleId)) {
      throw new Error(`Module already installed: ${moduleId}`);
    }

    this.ensureDependencies(module, projectRoot, installed);
    module.install(projectRoot);
    module.postInstall(projectRoot);
  }

  uninstall(moduleId: string, projectRoot: string): void {
    const installed = this.installedModules(projectRoot);
    if (!installed.has(moduleId)) {
      throw new Error(`Module not installed: ${moduleId}`);
    }

    const dependents = this.findDependents(moduleId, projectRoot);
    if (dependents.length > 0) {
      throw new Error(`Cannot remove module ${moduleId}; dependent modules installed: ${dependents.join(", ")}`);
    }

    const module = this.registry.find(moduleId);
    if (!module) {
      throw new Error(`Module not found: ${moduleId}`);
    }

    module.uninstall(projectRoot);
    this.removeFromManifest(moduleId, projectRoot);
  }

  isInstalled(moduleId: string, projectRoot: string): boolean {
    return this.installedModules(projectRoot).has(moduleId);
  }

  list(projectRoot: string): string[] {
    return Array.from(this.installedModules(projectRoot).values());
  }

  async initialize(): Promise<void> {
    return;
  }

  async load(): Promise<void> {
    return;
  }

  async start(): Promise<void> {
    return;
  }

  async stop(): Promise<void> {
    return;
  }

  async restart(): Promise<void> {
    return;
  }

  async destroy(): Promise<void> {
    return;
  }

  status(): LifecycleStatus {
    return { state: "loaded" };
  }

  info(moduleId: string): Module | undefined {
    return this.registry.find(moduleId);
  }

  private ensureDependencies(module: Module, projectRoot: string, installed: Set<string>): void {
    const visited = new Set<string>();
    const stack: string[] = [];

    const resolve = (current: string) => {
      if (stack.includes(current)) {
        throw new Error(`Dependency cycle detected: ${stack.join(" -> ")} -> ${current}`);
      }
      if (visited.has(current)) {
        return;
      }
      visited.add(current);
      stack.push(current);

      const target = this.registry.find(current);
      if (!target) {
        throw new Error(`Dependency not found: ${current}`);
      }

        for (const dependency of target.dependencies) {
        if (!installed.has(dependency)) {
          resolve(dependency);
          const dependencyModule = this.registry.find(dependency);
          if (!dependencyModule) {
            throw new Error(`Dependency not found: ${dependency}`);
          }
          dependencyModule.install(projectRoot);
          dependencyModule.postInstall(projectRoot);
          installed.add(dependency);
        }
      }
      stack.pop();
    };

    resolve(module.id);
  }

  private installedModules(projectRoot: string): Set<string> {
    const manifest = this.projectManifest(projectRoot);
    return new Set((manifest.modules ?? []) as string[]);
  }

  private projectManifest(projectRoot: string): { modules?: string[] } {
    const manifestPath = this.getManifestPath(projectRoot);
    if (!fs.existsSync(manifestPath)) {
      return { modules: [] };
    }
    return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  }

  private getManifestPath(projectRoot: string): string {
    const workspaceManifest = path.join(projectRoot, "hongmeng.workspace.json");
    const projectManifest = path.join(projectRoot, "hongmeng.json");
    if (fs.existsSync(workspaceManifest)) {
      return workspaceManifest;
    }
    return projectManifest;
  }

  private removeFromManifest(moduleId: string, projectRoot: string): void {
    const manifestPath = path.join(projectRoot, "hongmeng.json");
    if (!fs.existsSync(manifestPath)) {
      return;
    }
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    manifest.modules = (manifest.modules ?? []).filter((id: string) => id !== moduleId);
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), "utf8");
  }

  private findDependents(moduleId: string, projectRoot: string): string[] {
    const installed = this.installedModules(projectRoot);
    return Array.from(installed).filter((installedId) => {
      const module = this.registry.find(installedId);
      return module?.dependencies.includes(moduleId) ?? false;
    });
  }
}
