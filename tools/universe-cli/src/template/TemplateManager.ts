import fs from "node:fs";
import path from "node:path";
import { Template } from "./Template.js";
import { TemplateRegistry } from "./TemplateRegistry.js";
import { TemplateLoader } from "./TemplateLoader.js";
import { TemplateInstaller } from "./TemplateInstaller.js";
import { TemplateLifecycleManager, TemplateState } from "./TemplateLifecycle.js";
import { TemplateValidator } from "./TemplateValidator.js";
import { TemplateDependencyResolver } from "./TemplateDependency.js";
import { TemplateContextFactory, TemplateContext } from "./TemplateContext.js";
import { TemplateLogger } from "./TemplateLogger.js";
import { TemplateBuilder } from "./TemplateBuilder.js";
import { TemplateEngine } from "./TemplateEngine.js";
import { BuiltInTemplates } from "./BuiltInTemplates.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { ProjectManager } from "../project/ProjectManager.js";

export const TemplateEvents = {
  TemplateCreated: "template.created",
  TemplateLoaded: "template.loaded",
  TemplateInstalled: "template.installed",
  TemplateEnabled: "template.enabled",
  TemplateDisabled: "template.disabled",
  TemplateGenerating: "template.generating",
  TemplateGenerated: "template.generated",
  TemplateRemoved: "template.removed",
  TemplateError: "template.error"
} as const;

export class TemplateManager {
  private static instance: TemplateManager;
  readonly registry = new TemplateRegistry();
  readonly loader: TemplateLoader;
  readonly lifecycle = new TemplateLifecycleManager();
  readonly validator = new TemplateValidator();
  readonly dependencyResolver = new TemplateDependencyResolver();
  private installer: TemplateInstaller;
  private builder: TemplateBuilder;
  private engine?: TemplateEngine;
  private container: Container;

  constructor(
    private readonly templateRoot: string,
    container: Container
  ) {
    const roots = [templateRoot, "../templates", "../../templates"];
    this.loader = new TemplateLoader(roots);
    this.container = container;
    const packageManager = PackageManager.getInstance();
    this.installer = new TemplateInstaller(packageManager);
    
    const frameworkManager = FrameworkManager.getInstance();
    const projectManager = ProjectManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();

    this.builder = new TemplateBuilder(
      frameworkManager,
      projectManager,
      container.resolve("RuntimeManager") as RuntimeManager,
      packageManager,
      pluginManager,
      configurationManager,
      container.resolve("WorkspaceManager") as WorkspaceManager,
      container,
      eventBus
    );
  }

  static async getInstance(templateRoot?: string, container?: Container): Promise<TemplateManager> {
    if (!TemplateManager.instance) {
      TemplateManager.instance = new TemplateManager(
        templateRoot ?? path.join(process.cwd(), "templates"),
        container ?? new Container()
      );
      await TemplateManager.instance.initialize();
    }
    return TemplateManager.instance;
  }

  static reset(): void {
    TemplateManager.instance = new TemplateManager(
      path.join(process.cwd(), "templates"),
      new Container()
    );
  }

  async initialize(): Promise<void> {
    const registry = await this.loader.loadAll();
    for (const template of BuiltInTemplates) {
      registry.register(template);
    }
    for (const template of registry.list()) {
      this.registry.register(template);
    }
    this.engine = await TemplateEngine.create([this.templateRoot]);
  }

  create(name: string, type: string, outputPath: string): boolean {
    EventManager.getInstance().emit(TemplateEvents.TemplateCreated, { name, type }, "TemplateManager");
    return true;
  }

  async install(templateId: string): Promise<boolean> {
    const template = this.registry.get(templateId);
    if (!template) {
      EventManager.getInstance().emit(TemplateEvents.TemplateError, { id: templateId, error: "Template not found" }, "TemplateManager");
      return false;
    }

    const success = await this.installer.install(templateId);
    if (success) {
      this.lifecycle.transition(templateId, "validated", "installed");
      EventManager.getInstance().emit(TemplateEvents.TemplateInstalled, { id: templateId }, "TemplateManager");
    }

    return success;
  }

  async uninstall(templateId: string): Promise<boolean> {
    const success = await this.installer.uninstall(templateId);
    if (success) {
      EventManager.getInstance().emit(TemplateEvents.TemplateRemoved, { id: templateId }, "TemplateManager");
    }
    return success;
  }

  enable(templateId: string): boolean {
    const template = this.registry.get(templateId);
    if (!template) {
      return false;
    }

    this.lifecycle.transition(templateId, "installed", "enabled");
    EventManager.getInstance().emit(TemplateEvents.TemplateEnabled, { id: templateId }, "TemplateManager");
    return true;
  }

  disable(templateId: string): boolean {
    const template = this.registry.get(templateId);
    if (!template) {
      return false;
    }

    this.lifecycle.transition(templateId, "enabled", "disabled");
    EventManager.getInstance().emit(TemplateEvents.TemplateDisabled, { id: templateId }, "TemplateManager");
    return true;
  }

  async generate(templateId: string, projectName: string, outputPath: string): Promise<boolean> {
    const template = this.registry.get(templateId);
    if (!template) {
      EventManager.getInstance().emit(TemplateEvents.TemplateError, { id: templateId, error: "Template not found" }, "TemplateManager");
      return false;
    }

    this.lifecycle.transition(templateId, "enabled", "generating");
    EventManager.getInstance().emit(TemplateEvents.TemplateGenerating, { id: templateId, projectName }, "TemplateManager");

    const success = await this.builder.generate(template, projectName, outputPath);
    if (success) {
      this.lifecycle.transition(templateId, "generating", "generated");
      EventManager.getInstance().emit(TemplateEvents.TemplateGenerated, { id: templateId, projectName, outputPath }, "TemplateManager");
    }

    return success;
  }

  async validate(templateId: string): Promise<boolean> {
    const template = this.registry.get(templateId);
    if (!template) {
      return false;
    }

    const validation = this.validator.validateTemplate(template);
    return validation.valid;
  }

  list(): Template[] {
    return this.registry.list();
  }

  find(templateId: string): Template | undefined {
    return this.registry.get(templateId);
  }

  info(templateId: string): Template | undefined {
    return this.registry.get(templateId);
  }

  private createContext(template: Template): TemplateContext {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const frameworkManager = FrameworkManager.getInstance();
    const projectManager = ProjectManager.getInstance();

    return TemplateContextFactory.create(
      runtimeManager,
      workspaceManager,
      projectManager,
      frameworkManager,
      pluginManager,
      packageManager,
      configurationManager,
      this.container,
      eventBus,
      template
    );
  }
}
