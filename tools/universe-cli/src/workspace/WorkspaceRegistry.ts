import path from "node:path";
import { Workspace } from "./Workspace.js";
import { WorkspaceValidator, ValidationResult } from "./WorkspaceValidator.js";

export class WorkspaceRegistry {
  private workspaces = new Map<string, Workspace>();

  register(workspace: Workspace): void {
    const root = path.resolve(workspace.root);
    if (this.workspaces.has(root)) {
      throw new Error(`Workspace already registered: ${root}`);
    }
    this.workspaces.set(root, workspace);
  }

  load(workspace: Workspace): void {
    this.register(workspace);
  }

  save(workspace: Workspace): void {
    workspace.save();
  }

  find(workspaceRoot: string): Workspace | undefined {
    return this.workspaces.get(path.resolve(workspaceRoot));
  }

  list(): Workspace[] {
    return Array.from(this.workspaces.values());
  }

  async validate(workspaceRoot: string, validator: WorkspaceValidator): Promise<ValidationResult> {
    const workspace = this.find(workspaceRoot);
    if (!workspace) {
      throw new Error(`Workspace not registered: ${workspaceRoot}`);
    }
    return validator.validate(workspace);
  }
}
