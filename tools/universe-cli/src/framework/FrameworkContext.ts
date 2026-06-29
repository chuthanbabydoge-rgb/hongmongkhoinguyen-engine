import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { Container } from "../container/Container.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { Framework } from "./Framework.js";
import { FrameworkLogger } from "./FrameworkLogger.js";

export interface FrameworkContext {
  runtime: RuntimeManager;
  workspace: WorkspaceManager;
  container: Container;
  configuration: ConfigurationManager;
  events: EventManager;
  packageManager: PackageManager;
  pluginManager: PluginManager;
  framework: Framework;
  logger: FrameworkLogger;
}

export class FrameworkContextFactory {
  static create(
    runtime: RuntimeManager,
    workspace: WorkspaceManager,
    container: Container,
    configuration: ConfigurationManager,
    events: EventManager,
    packageManager: PackageManager,
    pluginManager: PluginManager,
    framework: Framework
  ): FrameworkContext {
    return {
      runtime,
      workspace,
      container,
      configuration,
      events,
      packageManager,
      pluginManager,
      framework,
      logger: new FrameworkLogger(framework.name)
    };
  }
}
