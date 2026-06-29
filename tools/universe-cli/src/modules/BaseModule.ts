import { Module, ModuleMetadata } from "./Module.js";
import fs from "node:fs";
import path from "node:path";

export abstract class BaseModule implements Module {
  abstract id: string;
  abstract name: string;
  abstract description: string;
  abstract version: string;
  abstract author: string;
  abstract dependencies: string[];
  abstract tags: string[];
  abstract category: string;

  install(projectRoot: string): void {
    const moduleDir = path.join(projectRoot, "modules", this.id);
    if (fs.existsSync(moduleDir)) {
      throw new Error(`Module already installed: ${this.id}`);
    }
    fs.mkdirSync(moduleDir, { recursive: true });
    fs.writeFileSync(path.join(moduleDir, "MODULE.md"), `# ${this.name}\n\n${this.description}\n`, "utf8");
  }

  uninstall(projectRoot: string): void {
    const moduleDir = path.join(projectRoot, "modules", this.id);
    if (!fs.existsSync(moduleDir)) {
      throw new Error(`Module not installed: ${this.id}`);
    }
    fs.rmSync(moduleDir, { recursive: true, force: true });
  }

  validate(projectRoot: string): boolean {
    const moduleDir = path.join(projectRoot, "modules", this.id);
    return fs.existsSync(moduleDir);
  }

  postInstall(projectRoot: string): void {
    const manifestPath = this.getManifestPath(projectRoot);
    if (!fs.existsSync(manifestPath)) {
      return;
    }
    const current = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    current.modules = current.modules ?? [];
    if (!current.modules.includes(this.id)) {
      current.modules.push(this.id);
      fs.writeFileSync(manifestPath, JSON.stringify(current, null, 2), "utf8");
    }
  }

  protected getManifestPath(projectRoot: string): string {
    const workspaceManifest = path.join(projectRoot, "hongmeng.workspace.json");
    const projectManifest = path.join(projectRoot, "hongmeng.json");
    if (fs.existsSync(workspaceManifest)) {
      return workspaceManifest;
    }
    return projectManifest;
  }
}
