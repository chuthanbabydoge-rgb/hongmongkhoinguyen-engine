import fs from "node:fs";
import path from "node:path";

export interface WorkspaceManifest {
  name: string;
  engine: string;
  version: string;
  framework?: string;
  modules: string[];
  apps: string[];
  services: string[];
  packages: string[];
  plugins: string[];
  assets: string[];
  configs: string[];
  docs: string[];
  scripts: string[];
  tools: string[];
}

export class Workspace {
  constructor(public readonly root: string, public manifest: WorkspaceManifest) {}

  get manifestPath(): string {
    return path.join(this.root, "hongmeng.workspace.json");
  }

  save(): void {
    fs.writeFileSync(this.manifestPath, JSON.stringify(this.manifest, null, 2), "utf8");
  }
}
