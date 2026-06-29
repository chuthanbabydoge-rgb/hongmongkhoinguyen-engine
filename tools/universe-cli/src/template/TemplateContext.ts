import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { ProjectManager } from "../project/ProjectManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { EventManager } from "../events/EventManager.js";
import { Template } from "./Template.js";
import { TemplateLogger } from "./TemplateLogger.js";

export interface TemplateContext {
  runtime: RuntimeManager;
  workspace: WorkspaceManager;
  project: ProjectManager;
  framework: FrameworkManager;
  plugin: PluginManager;
  package: PackageManager;
  configuration: ConfigurationManager;
  container: Container;
  events: ReturnType<typeof EventManager.getInstance>;
  template: Template;
  logger: TemplateLogger;
}

export class TemplateContextFactory {
  static create(
    runtime: RuntimeManager,
    workspace: WorkspaceManager,
    project: ProjectManager,
    framework: FrameworkManager,
    plugin: PluginManager,
    packageManager: PackageManager,
    configuration: ConfigurationManager,
    container: Container,
    events: ReturnType<typeof EventManager.getInstance>,
    template: Template
  ): TemplateContext {
    return {
      runtime,
      workspace,
      project,
      framework,
      plugin,
      package: packageManager,
      configuration,
      container,
      events,
      template,
      logger: new TemplateLogger(template.id)
    };
  }
}
