import path from "node:path";
import { fileURLToPath } from "node:url";
import { FrameworkRegistry } from "./FrameworkRegistry.js";
import { FrameworkInstaller } from "./FrameworkInstaller.js";
import { FrameworkLoader } from "./FrameworkLoader.js";
import { ModuleRegistry } from "../modules/ModuleRegistry.js";
import { BuiltInModules } from "../modules/builtin/BuiltInModules.js";
import { Module } from "../modules/Module.js";
import { ModuleManager } from "../modules/ModuleManager.js";
import { Framework } from "./Framework.js";
import { BaseLifecycle, LifecycleStatus } from "../lifecycle/Lifecycle.js";
import { EventEmitter } from "events";
import { FrameworkConfigManager, FrameworkConfig } from "./FrameworkConfig.js";
import { FrameworkDependencyResolver } from "./FrameworkDependencyResolver.js";
import { FrameworkValidator, ValidationResult } from "./FrameworkValidator.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../../..");

export interface FrameworkEvents {
  frameworkLoaded: (framework: Framework) => void;
  frameworkInstalled: (frameworkId: string, projectRoot: string) => void;
  frameworkRemoved: (frameworkId: string, projectRoot: string) => void;
  frameworkValidated: (frameworkId: string, valid: boolean) => void;
}

export class FrameworkManager extends BaseLifecycle {
  readonly registry = new FrameworkRegistry();
  readonly installer: FrameworkInstaller;
  readonly configManager: FrameworkConfigManager;
  readonly dependencyResolver: FrameworkDependencyResolver;
  readonly validator: FrameworkValidator;
  protected state: LifecycleStatus["state"] = "created";
  private loadedFrameworks: Map<string, Framework> = new Map();

  private constructor(private readonly moduleRegistry: ModuleRegistry) {
    super();
    this.installer = new FrameworkInstaller(this.registry, this.moduleRegistry);
    this.configManager = new FrameworkConfigManager();
    this.dependencyResolver = new FrameworkDependencyResolver(this.registry, this.moduleRegistry);
    this.validator = new FrameworkValidator(this.registry, this.moduleRegistry);
  }

  static async create(): Promise<FrameworkManager> {
    const moduleManager = await ModuleManager.create();
    const manager = new FrameworkManager(moduleManager.registry);

    const loader = new FrameworkLoader([
      path.join(repoRoot, "frameworks"),
      path.join(repoRoot, "plugins", "frameworks")
    ]);
    const externalRegistry = await loader.loadAll();

    for (const framework of externalRegistry.list()) {
      manager.registry.register(framework);
    }

    const builtInFrameworks = await manager.loadBuiltInFrameworks();
    builtInFrameworks.forEach((framework) => {
      if (!manager.registry.has(framework.id)) {
        manager.registry.register(framework);
      }
    });

    return manager;
  }

  private async loadBuiltInFrameworks(): Promise<Framework[]> {
    const { BuiltInFrameworks } = await import("./builtin/BuiltInFrameworks.js");
    return BuiltInFrameworks;
  }

  async initialize(): Promise<void> {
    this.setState("initializing");
    this.loadedFrameworks.clear();
    this.configManager.clear();
    this.setState("created");
  }

  async load(): Promise<void> {
    this.setState("loading");
    const frameworks = this.registry.list();
    frameworks.forEach((framework) => {
      this.loadedFrameworks.set(framework.id, framework);
      this.emit("frameworkLoaded", framework);
    });
    this.setState("loaded");
  }

  async start(): Promise<void> {
    this.setState("starting");
    this.setState("running");
  }

  async stop(): Promise<void> {
    this.setState("stopping");
    this.setState("stopped");
  }

  async restart(): Promise<void> {
    this.setState("restarting");
    await this.stop();
    await this.start();
  }

  async destroy(): Promise<void> {
    this.setState("destroyed");
    this.loadedFrameworks.clear();
  }

  status(): LifecycleStatus {
    return {
      state: this.state,
      lastError: undefined
    };
  }

  list(): Framework[] {
    return this.registry.list();
  }

  install(frameworkId: string, projectRoot: string): void {
    this.installer.install(frameworkId, projectRoot);
    this.emit("frameworkInstalled", frameworkId, projectRoot);
  }

  remove(frameworkId: string, projectRoot: string): void {
    this.installer.uninstall(frameworkId, projectRoot);
    this.emit("frameworkRemoved", frameworkId, projectRoot);
  }

  validate(frameworkId: string, projectRoot: string): boolean {
    const framework = this.registry.find(frameworkId);
    if (!framework) {
      return false;
    }
    const valid = framework.validate(projectRoot);
    this.emit("frameworkValidated", frameworkId, valid);
    return valid;
  }

  validateDetailed(frameworkId: string, projectRoot: string): ValidationResult {
    return this.validator.validate(frameworkId, projectRoot);
  }

  validateAll(projectRoot: string): Map<string, ValidationResult> {
    return this.validator.validateAll(projectRoot);
  }

  resolveDependencies(frameworkId: string): string[] {
    return this.dependencyResolver.resolve(frameworkId);
  }

  resolveAllDependencies(frameworkIds: string[]): string[] {
    return this.dependencyResolver.resolveAll(frameworkIds);
  }

  buildDependencyGraph(frameworkId: string) {
    return this.dependencyResolver.buildDependencyGraph(frameworkId);
  }

  validateDependencies(frameworkId: string) {
    return this.dependencyResolver.validateDependencies(frameworkId);
  }

  getConfig(frameworkId: string): FrameworkConfig | undefined {
    return this.configManager.getConfig(frameworkId);
  }

  setConfig(config: FrameworkConfig): void {
    this.configManager.setConfig(config);
  }

  enableFramework(frameworkId: string): void {
    this.configManager.enableFramework(frameworkId);
  }

  disableFramework(frameworkId: string): void {
    this.configManager.disableFramework(frameworkId);
  }

  isFrameworkEnabled(frameworkId: string): boolean {
    return this.configManager.isFrameworkEnabled(frameworkId);
  }

  setModuleOverride(frameworkId: string, moduleId: string, enabled: boolean): void {
    this.configManager.setModuleOverride(frameworkId, moduleId, enabled);
  }

  isModuleEnabled(frameworkId: string, moduleId: string): boolean {
    return this.configManager.isModuleEnabled(frameworkId, moduleId);
  }

  setSetting(frameworkId: string, key: string, value: unknown): void {
    this.configManager.setSetting(frameworkId, key, value);
  }

  getSetting(frameworkId: string, key: string): unknown {
    return this.configManager.getSetting(frameworkId, key);
  }

  info(frameworkId: string): Framework | undefined {
    return this.registry.find(frameworkId);
  }

  getLoadedFrameworks(): Framework[] {
    return Array.from(this.loadedFrameworks.values());
  }

  isLoaded(frameworkId: string): boolean {
    return this.loadedFrameworks.has(frameworkId);
  }
}
