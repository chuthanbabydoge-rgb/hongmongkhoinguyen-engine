import fs from "node:fs";
import path from "node:path";
import { Workspace } from "./Workspace.js";

export class WorkspaceLoader {
  constructor(private readonly roots: string[]) {}

  load(workspaceRoot: string): Workspace {
    const root = path.resolve(workspaceRoot);
    const manifestPath = path.join(root, "hongmeng.workspace.json");
    if (!fs.existsSync(manifestPath)) {
      throw new Error(`Workspace manifest not found at ${manifestPath}`);
    }

    const manifestText = fs.readFileSync(manifestPath, "utf8");
    const manifest = JSON.parse(manifestText);
    return new Workspace(root, manifest);
  }

  loadAll(): Workspace[] {
    return this.roots
      .filter((root) => fs.existsSync(path.join(root, "hongmeng.workspace.json")))
      .map((root) => this.load(root));
  }
}
