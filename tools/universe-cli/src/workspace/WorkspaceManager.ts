import fs from "node:fs";
import path from "node:path";
import { EventEmitter } from "events";
import { Workspace } from "./Workspace.js";
import { WorkspaceGenerator } from "./WorkspaceGenerator.js";
import { WorkspaceLoader } from "./WorkspaceLoader.js";
import { WorkspaceRegistry } from "./WorkspaceRegistry.js";
import { WorkspaceValidator } from "./WorkspaceValidator.js";
import { FrameworkManager } from "../frameworks/FrameworkManager.js";
import { Lifecycle, LifecycleStatus } from "../lifecycle/Lifecycle.js";
import { Container } from "../container/Container.js";
import { EventManager } from "../events/EventManager.js";
import { EventTypes } from "../events/EventTypes.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { ConfigScope } from "../config/Configuration.js";

export class WorkspaceManager extends EventEmitter implements Lifecycle {
  private container?: Container;
  protected state: LifecycleStatus["state"] = "created";
  private readonly generator = new WorkspaceGenerator();
  private readonly registry = new WorkspaceRegistry();
  private readonly validator = new WorkspaceValidator();

  constructor() {
    super();
  }

  static async create(container?: Container): Promise<WorkspaceManager> {
    const manager = new WorkspaceManager();
    if (container) {
      manager.container = container;
    }
    const configManager = ConfigurationManager.getInstance();
    configManager.load({ scope: "workspace", root: process.cwd() });
    return manager;
  }

  async init(workspaceRoot: string, name: string, frameworkId?: string): Promise<Workspace> {
    const workspace = this.generator.generate(workspaceRoot, name, frameworkId);
    this.registry.register(workspace);

    if (frameworkId) {
      const frameworkManager = await FrameworkManager.create();
      frameworkManager.install(frameworkId, workspaceRoot);
      workspace.manifest.framework = frameworkId;
      const framework = frameworkManager.info(frameworkId);
      if (framework) {
        workspace.manifest.modules = Array.from(new Set([...(workspace.manifest.modules ?? []), ...framework.modules]));
        workspace.save();
      }
    }

    return workspace;
  }

  async initialize(): Promise<void> {
    return;
  }

  async load(...args: unknown[]): Promise<void> {
    const workspaceRoot = typeof args[0] === "string" ? args[0] : process.cwd();
    await this.loadWorkspace(workspaceRoot);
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
    EventManager.getInstance().emit(EventTypes.WorkspaceDestroyed, {}, "WorkspaceManager");
    this.state = "destroyed";
  }

  status(): LifecycleStatus {
    return { state: "loaded" };
  }

  async loadWorkspace(workspaceRoot: string): Promise<Workspace> {
    const loader = new WorkspaceLoader([workspaceRoot]);
    const workspace = loader.load(workspaceRoot);
    this.registry.register(workspace);
    EventManager.getInstance().emit(EventTypes.WorkspaceLoaded, { name: workspace.manifest.name, root: workspaceRoot }, "WorkspaceManager");
    return workspace;
  }

  info(workspaceRoot: string): Workspace {
    const workspace = this.registry.find(workspaceRoot);
    if (!workspace) {
      throw new Error(`Workspace not loaded: ${workspaceRoot}`);
    }
    return workspace;
  }

  async validate(workspaceRoot: string) {
    const workspace = this.registry.find(workspaceRoot) ?? (await this.loadWorkspace(workspaceRoot));
    return this.validator.validate(workspace);
  }

  async clean(workspaceRoot: string): Promise<void> {
    const workspace = this.registry.find(workspaceRoot) ?? (await this.loadWorkspace(workspaceRoot));
    const root = workspace.root;
    const actualEntries = {
      apps: this.collectChildren(root, "apps"),
      services: this.collectChildren(root, "services"),
      packages: this.collectChildren(root, "packages"),
      plugins: this.collectChildren(root, "plugins")
    };

    workspace.manifest.apps = actualEntries.apps;
    workspace.manifest.services = actualEntries.services;
    workspace.manifest.packages = actualEntries.packages;
    workspace.manifest.plugins = actualEntries.plugins;
    workspace.save();
  }

  async doctor(workspaceRoot: string): Promise<{ valid: boolean; errors: string[]; warnings: string[] }> {
    const result = await this.validate(workspaceRoot);
    return result;
  }

  async createProject(workspaceRoot: string, projectName: string, kind: "apps" | "services" | "packages" | "plugins" = "apps"): Promise<void> {
    const workspace = this.registry.find(workspaceRoot) ?? (await this.loadWorkspace(workspaceRoot));
    const validKinds = ["apps", "services", "packages", "plugins"] as const;
    if (!validKinds.includes(kind)) {
      throw new Error(`Invalid project kind: ${kind}. Use one of ${validKinds.join(", ")}`);
    }

    const projectPath = path.join(workspace.root, kind, projectName);
    if (fs.existsSync(projectPath)) {
      throw new Error(`Project already exists: ${projectPath}`);
    }
    fs.mkdirSync(projectPath, { recursive: true });
    fs.writeFileSync(path.join(projectPath, "README.md"), `# ${projectName}\n\nGenerated ${kind} project.`, "utf8");

    workspace.manifest[kind] = Array.from(new Set([...(workspace.manifest[kind] ?? []), projectName]));
    workspace.save();
  }

  async listProjects(workspaceRoot: string) {
    const workspace = this.registry.find(workspaceRoot) ?? (await this.loadWorkspace(workspaceRoot));
    return {
      apps: workspace.manifest.apps,
      services: workspace.manifest.services,
      packages: workspace.manifest.packages,
      plugins: workspace.manifest.plugins
    };
  }

  async projectInfo(workspaceRoot: string, projectName: string) {
    const workspace = this.registry.find(workspaceRoot) ?? (await this.loadWorkspace(workspaceRoot));
    const groups = ["apps", "services", "packages", "plugins"] as const;
    for (const group of groups) {
      if (workspace.manifest[group].includes(projectName)) {
        return {
          name: projectName,
          kind: group,
          path: path.join(workspace.root, group, projectName)
        };
      }
    }
    throw new Error(`Project not found: ${projectName}`);
  }

  private collectChildren(root: string, directory: string): string[] {
    const target = path.join(root, directory);
    if (!fs.existsSync(target) || !fs.statSync(target).isDirectory()) {
      return [];
    }
    return fs.readdirSync(target, { withFileTypes: true })
      .filter((entry: fs.Dirent) => entry.isDirectory())
      .map((entry: fs.Dirent) => entry.name);
  }
}
