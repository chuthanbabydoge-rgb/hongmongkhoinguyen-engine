import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { ProjectManager } from "../project/ProjectManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { EventManager } from "../events/EventManager.js";
import { AssetManager } from "../asset/AssetManager.js";
import { Scene } from "./Scene.js";
import { SceneLogger } from "./SceneLogger.js";

export interface SceneContext {
  runtime: RuntimeManager;
  workspace: WorkspaceManager;
  project: ProjectManager;
  framework: FrameworkManager;
  plugin: PluginManager;
  package: PackageManager;
  configuration: ConfigurationManager;
  container: Container;
  events: ReturnType<typeof EventManager.getInstance>;
  asset: AssetManager;
  scene: Scene;
  logger: SceneLogger;
}

export class SceneContextFactory {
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
    asset: AssetManager,
    scene: Scene
  ): SceneContext {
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
      asset,
      scene,
      logger: new SceneLogger(scene.id)
    };
  }
}
