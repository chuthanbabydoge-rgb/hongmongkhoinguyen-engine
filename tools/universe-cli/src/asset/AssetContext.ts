import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { ProjectManager } from "../project/ProjectManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { TemplateManager } from "../template/TemplateManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { EventManager } from "../events/EventManager.js";
import { Asset } from "./Asset.js";
import { AssetLogger } from "./AssetLogger.js";

export interface AssetContext {
  runtime: RuntimeManager;
  workspace: WorkspaceManager;
  project: ProjectManager;
  framework: FrameworkManager;
  template: TemplateManager;
  plugin: PluginManager;
  package: PackageManager;
  configuration: ConfigurationManager;
  container: Container;
  events: ReturnType<typeof EventManager.getInstance>;
  asset: Asset;
  logger: AssetLogger;
}

export class AssetContextFactory {
  static create(
    runtime: RuntimeManager,
    workspace: WorkspaceManager,
    project: ProjectManager,
    framework: FrameworkManager,
    template: TemplateManager,
    plugin: PluginManager,
    packageManager: PackageManager,
    configuration: ConfigurationManager,
    container: Container,
    events: ReturnType<typeof EventManager.getInstance>,
    asset: Asset
  ): AssetContext {
    return {
      runtime,
      workspace,
      project,
      framework,
      template,
      plugin,
      package: packageManager,
      configuration,
      container,
      events,
      asset,
      logger: new AssetLogger(asset.id)
    };
  }
}
