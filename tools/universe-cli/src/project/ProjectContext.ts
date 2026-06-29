import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { EventManager } from "../events/EventManager.js";
import { Project } from "./Project.js";
import { ProjectLogger } from "./ProjectLogger.js";

export interface ProjectContext {
  runtime: RuntimeManager;
  workspace: WorkspaceManager;
  framework: FrameworkManager;
  plugin: PluginManager;
  package: PackageManager;
  configuration: ConfigurationManager;
  container: Container;
  events: ReturnType<typeof EventManager.getInstance>
  project: Project;
  logger: ProjectLogger;
}

export class ProjectContextFactory {
  static create(
    runtime: RuntimeManager,
    workspace: WorkspaceManager,
    framework: FrameworkManager,
    plugin: PluginManager,
    packageManager: PackageManager,
    configuration: ConfigurationManager,
    container: Container,
    events: ReturnType<typeof EventManager.getInstance>,
    project: Project
  ): ProjectContext {
    return {
      runtime,
      workspace,
      framework,
      plugin,
      package: packageManager,
      configuration,
      container,
      events,
      project,
      logger: new ProjectLogger(project.name)
    };
  }
}
