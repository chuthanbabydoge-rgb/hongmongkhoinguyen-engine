import fs from "node:fs";
import path from "node:path";
import { Workspace, WorkspaceManifest } from "./Workspace.js";

const DEFAULT_DIRECTORIES = [
  "apps",
  "services",
  "packages",
  "plugins",
  "assets",
  "configs",
  "scripts",
  "docs",
  "tools"
];

export class WorkspaceGenerator {
  generate(workspaceRoot: string, name: string, frameworkId?: string): Workspace {
    if (fs.existsSync(workspaceRoot) && fs.existsSync(path.join(workspaceRoot, "hongmeng.workspace.json"))) {
      throw new Error(`Workspace already exists at ${workspaceRoot}`);
    }

    fs.mkdirSync(workspaceRoot, { recursive: true });
    DEFAULT_DIRECTORIES.forEach((directory) => fs.mkdirSync(path.join(workspaceRoot, directory), { recursive: true }));

    const manifest: WorkspaceManifest = {
      name,
      engine: "HongMongKhoiNguyen Engine",
      version: "1.0.0",
      framework: frameworkId,
      modules: [],
      apps: [],
      services: [],
      packages: [],
      plugins: [],
      assets: [],
      configs: [],
      docs: [],
      scripts: [],
      tools: []
    };

    const workspace = new Workspace(workspaceRoot, manifest);
    workspace.save();
    return workspace;
  }
}
