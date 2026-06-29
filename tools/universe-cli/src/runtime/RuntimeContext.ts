import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeContext as RuntimeContextShape } from "./RuntimeTask.js";

export class RuntimeContextFactory {
  static async create(workspaceRoot: string): Promise<RuntimeContextShape> {
    const manager = await WorkspaceManager.create();
    let workspace: unknown;
    try {
      workspace = await manager.load(workspaceRoot);
    } catch {
      workspace = undefined;
    }

    const manifest = workspace && typeof workspace === "object" && "manifest" in workspace
      ? (workspace as { manifest: { framework?: string; modules?: string[]; plugins?: string[]; apps?: string[]; services?: string[]; packages?: string[]; name?: string; engine?: string; version?: string } }).manifest
      : undefined;

    return {
      workspaceRoot,
      workspace,
      framework: manifest?.framework,
      modules: manifest?.modules ?? [],
      plugins: manifest?.plugins ?? [],
      environment: Object.fromEntries(Object.entries(process.env).filter(([, value]) => value !== undefined)),
      configuration: {
        workspaceName: manifest?.name,
        engine: manifest?.engine,
        version: manifest?.version
      },
      apps: manifest?.apps ?? [],
      services: manifest?.services ?? [],
      packages: manifest?.packages ?? []
    };
  }
}
