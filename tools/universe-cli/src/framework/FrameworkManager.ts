import fs from "node:fs";
import path from "node:path";
import { Framework, FrameworkAPI, FrameworkState } from "./Framework.js";
import { FrameworkRegistry } from "./FrameworkRegistry.js";
import { FrameworkLoader } from "./FrameworkLoader.js";
import { FrameworkInstaller } from "./FrameworkInstaller.js";
import { FrameworkLifecycleManager } from "./FrameworkLifecycle.js";
import { FrameworkValidator } from "./FrameworkValidator.js";
import { FrameworkDependencyResolver } from "./FrameworkDependency.js";
import { FrameworkContextFactory, FrameworkContext } from "./FrameworkContext.js";
import { FrameworkLogger } from "./FrameworkLogger.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PluginManager } from "../plugin/PluginManager.js";

export const FrameworkEvents = {
  FrameworkCreated: "framework.created",
  FrameworkLoaded: "framework.loaded",
  FrameworkValidated: "framework.validated",
  FrameworkInstalled: "framework.installed",
  FrameworkInitialized: "framework.initialized",
  FrameworkRunning: "framework.running",
  FrameworkStopped: "framework.stopped",
  FrameworkDisposed: "framework.disposed",
  FrameworkError: "framework.error"
} as const;

export class FrameworkManager {
  private static instance: FrameworkManager;
  readonly registry = new FrameworkRegistry();
  readonly loader: FrameworkLoader;
  readonly lifecycle = new FrameworkLifecycleManager();
  readonly validator = new FrameworkValidator();
  readonly dependencyResolver = new FrameworkDependencyResolver();
  private installer: FrameworkInstaller;
  private loadedFrameworks = new Map<string, FrameworkAPI>();
  private container: Container;

  constructor(
    private readonly frameworkRoot: string,
    container: Container
  ) {
    this.loader = new FrameworkLoader(frameworkRoot);
    this.container = container;
    const packageManager = PackageManager.getInstance();
    this.installer = new FrameworkInstaller(packageManager);
  }

  static getInstance(frameworkRoot?: string, container?: Container): FrameworkManager {
    if (!FrameworkManager.instance) {
      FrameworkManager.instance = new FrameworkManager(
        frameworkRoot ?? path.join(process.cwd(), "frameworks"),
        container ?? new Container()
      );
    }
    return FrameworkManager.instance;
  }

  static reset(): void {
    FrameworkManager.instance = new FrameworkManager(
      path.join(process.cwd(), "frameworks"),
      new Container()
    );
  }

  discover(): Framework[] {
    if (!fs.existsSync(this.frameworkRoot)) {
      return [];
    }

    const frameworks: Framework[] = [];
    const entries = fs.readdirSync(this.frameworkRoot, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith(".")) {
        const frameworkPath = path.join(this.frameworkRoot, entry.name);
        const framework = this.loader.load(frameworkPath);
        if (framework) {
          frameworks.push(framework);
        }
      }
    }

    return frameworks;
  }

  async load(frameworkId: string): Promise<boolean> {
    EventManager.getInstance().emit(FrameworkEvents.FrameworkLoaded, { id: frameworkId }, "FrameworkManager");

    const frameworkPath = path.join(this.frameworkRoot, frameworkId);
    const framework = this.loader.load(frameworkPath);

    if (!framework) {
      EventManager.getInstance().emit(FrameworkEvents.FrameworkError, { id: frameworkId, error: "Failed to load framework" }, "FrameworkManager");
      return false;
    }

    this.registry.register(framework);
    this.lifecycle.transition(frameworkId, "created", "loaded");
    framework.state = "loaded";

    EventManager.getInstance().emit(FrameworkEvents.FrameworkCreated, { framework }, "FrameworkManager");
    return true;
  }

  async validate(frameworkId: string): Promise<boolean> {
    const framework = this.registry.get(frameworkId);
    if (!framework) {
      return false;
    }

    const validation = this.validator.validateFramework(framework);
    if (!validation.valid) {
      EventManager.getInstance().emit(FrameworkEvents.FrameworkError, { id: frameworkId, error: validation.errors.join(", ") }, "FrameworkManager");
      return false;
    }

    this.lifecycle.transition(frameworkId, "loaded", "validated");
    framework.state = "validated";

    EventManager.getInstance().emit(FrameworkEvents.FrameworkValidated, { id: frameworkId }, "FrameworkManager");
    return true;
  }

  async install(frameworkId: string, projectRoot: string): Promise<boolean> {
    const success = await this.installer.install(frameworkId, projectRoot);
    if (success) {
      const framework = this.registry.get(frameworkId);
      if (framework) {
        this.lifecycle.transition(frameworkId, "validated", "installed");
        framework.state = "installed";
        framework.installedAt = Date.now();
      }
      EventManager.getInstance().emit(FrameworkEvents.FrameworkInstalled, { id: frameworkId }, "FrameworkManager");
    }
    return success;
  }

  async initialize(frameworkId: string): Promise<boolean> {
    const framework = this.registry.get(frameworkId);
    if (!framework || !framework.enabled) {
      return false;
    }

    const api = await this.loader.loadAPI(framework);
    if (!api) {
      EventManager.getInstance().emit(FrameworkEvents.FrameworkError, { id: frameworkId, error: "Failed to load framework API" }, "FrameworkManager");
      return false;
    }

    const context = this.createContext(framework);
    try {
      await (api as FrameworkAPI).initialize(context);
      this.loadedFrameworks.set(frameworkId, api as FrameworkAPI);
      this.lifecycle.transition(frameworkId, "installed", "initialized");
      framework.state = "initialized";

      EventManager.getInstance().emit(FrameworkEvents.FrameworkInitialized, { id: frameworkId }, "FrameworkManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(FrameworkEvents.FrameworkError, { id: frameworkId, error: (error as Error).message }, "FrameworkManager");
      return false;
    }
  }

  async start(frameworkId: string): Promise<boolean> {
    const framework = this.registry.get(frameworkId);
    const api = this.loadedFrameworks.get(frameworkId);

    if (!framework || !api) {
      return false;
    }

    const context = this.createContext(framework);
    try {
      await api.start(context);
      this.lifecycle.transition(frameworkId, "initialized", "running");
      framework.state = "running";

      EventManager.getInstance().emit(FrameworkEvents.FrameworkRunning, { id: frameworkId }, "FrameworkManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(FrameworkEvents.FrameworkError, { id: frameworkId, error: (error as Error).message }, "FrameworkManager");
      return false;
    }
  }

  async stop(frameworkId: string): Promise<boolean> {
    const framework = this.registry.get(frameworkId);
    const api = this.loadedFrameworks.get(frameworkId);

    if (!framework || !api) {
      return false;
    }

    const context = this.createContext(framework);
    try {
      await api.stop(context);
      this.lifecycle.transition(frameworkId, "running", "stopped");
      framework.state = "stopped";

      EventManager.getInstance().emit(FrameworkEvents.FrameworkStopped, { id: frameworkId }, "FrameworkManager");
      return true;
    } catch (error) {
      EventManager.getInstance().emit(FrameworkEvents.FrameworkError, { id: frameworkId, error: (error as Error).message }, "FrameworkManager");
      return false;
    }
  }

  async dispose(frameworkId: string): Promise<boolean> {
    const api = this.loadedFrameworks.get(frameworkId);
    if (api) {
      try {
        await api.dispose();
      } catch (error) {
        console.error(`Error disposing framework ${frameworkId}: ${(error as Error).message}`);
      }
      this.loadedFrameworks.delete(frameworkId);
    }

    const framework = this.registry.get(frameworkId);
    if (framework) {
      this.lifecycle.transition(frameworkId, "stopped", "disposed");
      framework.state = "disposed";
    }

    EventManager.getInstance().emit(FrameworkEvents.FrameworkDisposed, { id: frameworkId }, "FrameworkManager");
    return true;
  }

  enable(frameworkId: string): boolean {
    return this.registry.enable(frameworkId);
  }

  disable(frameworkId: string): boolean {
    return this.registry.disable(frameworkId);
  }

  list(): Framework[] {
    return this.registry.getAll();
  }

  info(frameworkId: string): Framework | undefined {
    return this.registry.get(frameworkId);
  }

  async uninstall(frameworkId: string, projectRoot: string): Promise<boolean> {
    await this.stop(frameworkId);
    await this.dispose(frameworkId);
    await this.installer.uninstall(frameworkId, projectRoot);
    return true;
  }

  private createContext(framework: Framework): FrameworkContext {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventManager = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();
    const pluginManager = PluginManager.getInstance();

    return FrameworkContextFactory.create(
      runtimeManager,
      workspaceManager,
      this.container,
      configurationManager,
      eventManager,
      packageManager,
      pluginManager,
      framework
    );
  }
}
