import fs from "node:fs";
import path from "node:path";
import { Project, ProjectAPI, ProjectState } from "./Project.js";
import { ProjectRegistry } from "./ProjectRegistry.js";
import { ProjectLoader } from "./ProjectLoader.js";
import { ProjectInstaller } from "./ProjectInstaller.js";
import { ProjectLifecycleManager } from "./ProjectLifecycle.js";
import { ProjectValidator } from "./ProjectValidator.js";
import { ProjectDependencyResolver } from "./ProjectDependency.js";
import { ProjectContextFactory, ProjectContext } from "./ProjectContext.js";
import { ProjectLogger } from "./ProjectLogger.js";
import { ProjectBuilder } from "./ProjectBuilder.js";
import { ProjectTemplate } from "./ProjectTemplate.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";

export const ProjectEvents = {
  ProjectCreated: "project.created",
  ProjectLoaded: "project.loaded",
  ProjectOpened: "project.opened",
  ProjectClosed: "project.closed",
  ProjectBuildStarted: "project.build.started",
  ProjectBuildFinished: "project.build.finished",
  ProjectCleaned: "project.cleaned",
  ProjectRemoved: "project.removed",
  ProjectError: "project.error"
} as const;

export class ProjectManager {
  private static instance: ProjectManager;
  readonly registry = new ProjectRegistry();
  readonly loader: ProjectLoader;
  readonly lifecycle = new ProjectLifecycleManager();
  readonly validator = new ProjectValidator();
  readonly dependencyResolver = new ProjectDependencyResolver();
  private installer: ProjectInstaller;
  private builder: ProjectBuilder;
  private loadedProjects = new Map<string, ProjectAPI>();
  private container: Container;

  constructor(
    private readonly projectRoot: string,
    container: Container
  ) {
    this.loader = new ProjectLoader(projectRoot);
    this.container = container;
    const packageManager = PackageManager.getInstance();
    this.installer = new ProjectInstaller(packageManager);
    
    const frameworkManager = FrameworkManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();

    this.builder = new ProjectBuilder(
      frameworkManager,
      container.resolve("RuntimeManager") as RuntimeManager,
      packageManager,
      pluginManager,
      configurationManager,
      container.resolve("WorkspaceManager") as WorkspaceManager,
      container,
      eventBus
    );
  }

  static getInstance(projectRoot?: string, container?: Container): ProjectManager {
    if (!ProjectManager.instance) {
      ProjectManager.instance = new ProjectManager(
        projectRoot ?? path.join(process.cwd(), "projects"),
        container ?? new Container()
      );
    }
    return ProjectManager.instance;
  }

  static reset(): void {
    ProjectManager.instance = new ProjectManager(
      path.join(process.cwd(), "projects"),
      new Container()
    );
  }

  discover(): Project[] {
    if (!fs.existsSync(this.projectRoot)) {
      return [];
    }

    const projects: Project[] = [];
    const entries = fs.readdirSync(this.projectRoot, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        const projectPath = path.join(this.projectRoot, entry.name);
        const project = this.loader.load(projectPath);
        if (project) {
          projects.push(project);
        }
      }
    }

    return projects;
  }

  create(name: string, framework: string, outputPath: string): boolean {
    ProjectTemplate.generate(name, framework, outputPath);
    EventManager.getInstance().emit(ProjectEvents.ProjectCreated, { name, framework }, "ProjectManager");
    return true;
  }

  async load(projectId: string): Promise<boolean> {
    const projectPath = path.join(this.projectRoot, projectId);
    const project = this.loader.load(projectPath);

    if (!project) {
      EventManager.getInstance().emit(ProjectEvents.ProjectError, { id: projectId, error: "Failed to load project" }, "ProjectManager");
      return false;
    }

    this.registry.register(project);
    this.lifecycle.transition(projectId, "created", "loaded");
    project.state = "loaded";

    EventManager.getInstance().emit(ProjectEvents.ProjectLoaded, { id: projectId }, "ProjectManager");
    return true;
  }

  async validate(projectId: string): Promise<boolean> {
    const project = this.registry.get(projectId);
    if (!project) {
      return false;
    }

    const validation = this.validator.validateProject(project);
    if (!validation.valid) {
      EventManager.getInstance().emit(ProjectEvents.ProjectError, { id: projectId, error: validation.errors.join(", ") }, "ProjectManager");
      return false;
    }

    this.lifecycle.transition(projectId, "loaded", "validated");
    project.state = "validated";

    return true;
  }

  async open(projectId: string): Promise<boolean> {
    const project = this.registry.get(projectId);
    if (!project) {
      return false;
    }

    const api = await this.loader.loadAPI(project);
    if (!api) {
      EventManager.getInstance().emit(ProjectEvents.ProjectError, { id: projectId, error: "Failed to load project API" }, "ProjectManager");
      return false;
    }

    const context = this.createContext(project);
    try {
      await (api as ProjectAPI).open(context);
      this.loadedProjects.set(projectId, api as ProjectAPI);
      this.lifecycle.transition(projectId, "validated", "opened");
      project.state = "opened";
      project.openedAt = Date.now();

      EventManager.getInstance().emit(ProjectEvents.ProjectOpened, { id: projectId }, "ProjectManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(ProjectEvents.ProjectError, { id: projectId, error: (error as Error).message }, "ProjectManager");
      return false;
    }
  }

  async close(projectId: string): Promise<boolean> {
    const project = this.registry.get(projectId);
    const api = this.loadedProjects.get(projectId);

    if (!project || !api) {
      return false;
    }

    const context = this.createContext(project);
    try {
      await api.close(context);
      this.lifecycle.transition(projectId, "opened", "closed");
      project.state = "closed";

      EventManager.getInstance().emit(ProjectEvents.ProjectClosed, { id: projectId }, "ProjectManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(ProjectEvents.ProjectError, { id: projectId, error: (error as Error).message }, "ProjectManager");
      return false;
    }
  }

  async build(projectId: string): Promise<boolean> {
    const project = this.registry.get(projectId);
    if (!project) {
      return false;
    }

    this.lifecycle.transition(projectId, "opened", "building");
    project.state = "building";

    const success = await this.builder.build(project);
    if (success) {
      this.lifecycle.transition(projectId, "building", "built");
      project.state = "built";
      project.builtAt = Date.now();
    }

    return success;
  }

  async clean(projectId: string): Promise<boolean> {
    const project = this.registry.get(projectId);
    if (!project) {
      return false;
    }

    const success = await this.builder.clean(project);
    return success;
  }

  async remove(projectId: string): Promise<boolean> {
    await this.close(projectId);
    await this.dispose(projectId);

    const project = this.registry.get(projectId);
    if (project) {
      const projectPath = path.join(this.projectRoot, projectId);
      if (fs.existsSync(projectPath)) {
        fs.rmSync(projectPath, { recursive: true, force: true });
      }
      this.registry.unregister(projectId);
    }

    EventManager.getInstance().emit(ProjectEvents.ProjectRemoved, { id: projectId }, "ProjectManager");
    return true;
  }

  async dispose(projectId: string): Promise<boolean> {
    const api = this.loadedProjects.get(projectId);
    if (api) {
      try {
        await api.dispose();
      } catch (error) {
        console.error(`Error disposing project ${projectId}: ${(error as Error).message}`);
      }
      this.loadedProjects.delete(projectId);
    }

    const project = this.registry.get(projectId);
    if (project) {
      this.lifecycle.transition(projectId, "closed", "disposed");
      project.state = "disposed";
    }

    return true;
  }

  doctor(projectId: string): ValidationResult {
    const project = this.registry.get(projectId);
    if (!project) {
      return { valid: false, errors: ["Project not found"], warnings: [] };
    }

    return this.validator.validateProject(project);
  }

  list(): Project[] {
    return this.registry.getAll();
  }

  find(projectId: string): Project | undefined {
    return this.registry.get(projectId);
  }

  info(projectId: string): Project | undefined {
    return this.registry.get(projectId);
  }

  private createContext(project: Project): ProjectContext {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const frameworkManager = FrameworkManager.getInstance();

    return ProjectContextFactory.create(
      runtimeManager,
      workspaceManager,
      frameworkManager,
      pluginManager,
      packageManager,
      configurationManager,
      this.container,
      eventBus,
      project
    );
  }
}

interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}
