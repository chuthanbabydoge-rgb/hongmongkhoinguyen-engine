import path from "node:path";
import { Command } from "commander";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";

const workspaceCommand = new Command("workspace").description("Manage HongMongKhoiNguyen workspaces");

const ensureWorkspaceRoot = (workspace?: string): string => {
  return workspace ? path.resolve(workspace) : process.cwd();
};

workspaceCommand
  .command("init")
  .description("Initialize a new workspace")
  .argument("<name>")
  .option("-f, --framework <framework>", "Optional framework id to install")
  .option("-w, --workspace <workspaceRoot>", "Workspace root directory")
  .action(async (name: string, options: { framework?: string; workspace?: string }) => {
    const manager = await WorkspaceManager.create();
    const workspaceRoot = ensureWorkspaceRoot(options.workspace);
    await manager.init(workspaceRoot, name, options.framework);
    console.log(`Workspace initialized at ${workspaceRoot}`);
  });

workspaceCommand
  .command("info")
  .description("Show workspace information")
  .option("-w, --workspace <workspaceRoot>", "Workspace root directory")
  .action(async (options: { workspace?: string }) => {
    const manager = await WorkspaceManager.create();
    const workspaceRoot = ensureWorkspaceRoot(options.workspace);
    const workspace = await manager.loadWorkspace(workspaceRoot);
    console.log(`Workspace: ${workspace.manifest.name}`);
    console.log(`Root: ${workspace.root}`);
    console.log(`Framework: ${workspace.manifest.framework ?? "none"}`);
    console.log(`Modules: ${(workspace.manifest.modules ?? []).join(", ")}`);
    console.log(`Apps: ${(workspace.manifest.apps ?? []).join(", ")}`);
    console.log(`Services: ${(workspace.manifest.services ?? []).join(", ")}`);
    console.log(`Packages: ${(workspace.manifest.packages ?? []).join(", ")}`);
    console.log(`Plugins: ${(workspace.manifest.plugins ?? []).join(", ")}`);
  });

workspaceCommand
  .command("validate")
  .description("Validate a workspace manifest and structure")
  .option("-w, --workspace <workspaceRoot>", "Workspace root directory")
  .action(async (options: { workspace?: string }) => {
    const manager = await WorkspaceManager.create();
    const workspaceRoot = ensureWorkspaceRoot(options.workspace);
    const result = await manager.validate(workspaceRoot);
    console.log(`Workspace valid: ${result.valid}`);
    result.errors.forEach((error) => console.log(`- ERROR: ${error}`));
    result.warnings.forEach((warning) => console.log(`- WARNING: ${warning}`));
  });

workspaceCommand
  .command("clean")
  .description("Refresh workspace manifest from actual folder structure")
  .option("-w, --workspace <workspaceRoot>", "Workspace root directory")
  .action(async (options: { workspace?: string }) => {
    const manager = await WorkspaceManager.create();
    const workspaceRoot = ensureWorkspaceRoot(options.workspace);
    await manager.clean(workspaceRoot);
    console.log(`Workspace manifest cleaned: ${workspaceRoot}`);
  });

workspaceCommand
  .command("doctor")
  .description("Run workspace health checks")
  .option("-w, --workspace <workspaceRoot>", "Workspace root directory")
  .action(async (options: { workspace?: string }) => {
    const manager = await WorkspaceManager.create();
    const workspaceRoot = ensureWorkspaceRoot(options.workspace);
    const result = await manager.doctor(workspaceRoot);
    console.log(`Workspace valid: ${result.valid}`);
    result.errors.forEach((error) => console.log(`- ERROR: ${error}`));
    result.warnings.forEach((warning) => console.log(`- WARNING: ${warning}`));
  });

export { workspaceCommand };
