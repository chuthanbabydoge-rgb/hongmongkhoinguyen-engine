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
import { SceneManager } from "../scene/SceneManager.js";
import { WorldManager } from "../world/WorldManager.js";
import { Entity } from "./Entity.js";
import { EntityLogger } from "./EntityLogger.js";

export interface EntityContext {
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
  scene: SceneManager;
  world: WorldManager;
  entity: Entity;
  logger: EntityLogger;
}

export class EntityContextFactory {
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
    scene: SceneManager,
    world: WorldManager,
    entity: Entity
  ): EntityContext {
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
      world,
      entity,
      logger: new EntityLogger(entity.id)
    };
  }
}
