import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { EventManager } from "../events/EventManager.js";
import { Container } from "../container/Container.js";
import { PackageManager } from "../package/PackageManager.js";
import { PluginLogger } from "./PluginLogger.js";
import { Plugin } from "./Plugin.js";

export interface PluginContext {
  workspace: WorkspaceManager;
  runtime: RuntimeManager;
  configuration: ConfigurationManager;
  events: EventManager;
  container: Container;
  packageManager: PackageManager;
  logger: PluginLogger;
  plugin: Plugin;
}

export class PluginContextFactory {
  static create(
    workspace: WorkspaceManager,
    runtime: RuntimeManager,
    configuration: ConfigurationManager,
    events: EventManager,
    container: Container,
    packageManager: PackageManager,
    plugin: Plugin
  ): PluginContext {
    const logger = new PluginLogger(plugin.name);
    return {
      workspace,
      runtime,
      configuration,
      events,
      container,
      packageManager,
      logger,
      plugin
    };
  }
}
