import fs from "node:fs";
import path from "node:path";
import { Entity } from "./Entity.js";
import { EntityRegistry } from "./EntityRegistry.js";
import { EntityLoader } from "./EntityLoader.js";
import { EntitySaver } from "./EntitySaver.js";
import { EntitySerializer } from "./EntitySerializer.js";
import { EntityBuilder } from "./EntityBuilder.js";
import { EntityFactory } from "./EntityFactory.js";
import { EntityLifecycleManager } from "./EntityLifecycle.js";
import { EntityValidator } from "./EntityValidator.js";
import { EntityDependencyResolver } from "./EntityDependency.js";
import { EntityContextFactory, EntityContext } from "./EntityContext.js";
import { EntityLogger } from "./EntityLogger.js";
import { EntityHierarchy } from "./EntityHierarchy.js";
import { EntityQuery } from "./EntityQuery.js";
import { EntityPrefabManager } from "./EntityPrefab.js";
import { EntityTagManager } from "./EntityTag.js";
import { EntityLayerManager } from "./EntityLayer.js";
import { EntityArchetypeManager } from "./EntityArchetype.js";
import { BaseEntitySDK } from "./EntityAPI.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { ProjectManager } from "../project/ProjectManager.js";
import { AssetManager } from "../asset/AssetManager.js";
import { SceneManager } from "../scene/SceneManager.js";
import { WorldManager } from "../world/WorldManager.js";

export const EntityEvents = {
  EntityCreated: "entity.created",
  EntityLoaded: "entity.loaded",
  EntitySaved: "entity.saved",
  EntityCloned: "entity.cloned",
  EntityRemoved: "entity.removed",
  EntityValidated: "entity.validated",
  EntityActivated: "entity.activated",
  EntityDeactivated: "entity.deactivated",
  EntityDestroyed: "entity.destroyed"
} as const;

export class EntityManager extends BaseEntitySDK {
  private static instance: EntityManager;
  readonly registry = new EntityRegistry();
  readonly loader: EntityLoader;
  readonly saver: EntitySaver;
  readonly serializer = new EntitySerializer();
  readonly builder = new EntityBuilder();
  readonly lifecycle = new EntityLifecycleManager();
  readonly validator = new EntityValidator();
  readonly dependencyResolver = new EntityDependencyResolver();
  readonly prefabManager = new EntityPrefabManager();
  readonly tagManager = new EntityTagManager();
  readonly layerManager = new EntityLayerManager();
  readonly archetypeManager = new EntityArchetypeManager();
  private container: Container;

  constructor(
    private readonly entityRoot: string,
    container: Container
  ) {
    super();
    this.loader = new EntityLoader(entityRoot);
    this.saver = new EntitySaver(entityRoot);
    this.container = container;
  }

  static async getInstance(entityRoot?: string, container?: Container): Promise<EntityManager> {
    if (!EntityManager.instance) {
      EntityManager.instance = new EntityManager(
        entityRoot ?? path.join(process.cwd(), "Entities"),
        container ?? new Container()
      );
      await EntityManager.instance.initialize();
    }
    return EntityManager.instance;
  }

  static reset(): void {
    EntityManager.instance = new EntityManager(
      path.join(process.cwd(), "Entities"),
      new Container()
    );
  }

  async initialize(): Promise<void> {
    const entityDirs = this.findEntityDirectories();
    for (const dir of entityDirs) {
      const manifestPath = path.join(dir, "hmk-entity.json");
      if (fs.existsSync(manifestPath)) {
        const data = await this.loader.load(path.basename(dir));
        if (data) {
          // Entity would be loaded and registered here
        }
      }
    }
  }

  private findEntityDirectories(): string[] {
    const dirs: string[] = [];
    if (!fs.existsSync(this.entityRoot)) {
      return dirs;
    }

    const entries = fs.readdirSync(this.entityRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        dirs.push(path.join(this.entityRoot, entry.name));
      }
    }

    return dirs;
  }

  async create(name: string, displayName: string): Promise<Entity | null> {
    const entity = EntityFactory.createEmpty(name, displayName);
    this.registry.register(entity);
    this.lifecycle.setState("Created");
    EventManager.getInstance().emit(EntityEvents.EntityCreated, { entityId: entity.id }, "EntityManager");
    return entity;
  }

  async open(entityId: string): Promise<Entity | null> {
    const entity = this.registry.find(entityId);
    if (entity) {
      this.lifecycle.transition("Loaded");
      EventManager.getInstance().emit(EntityEvents.EntityLoaded, { entityId }, "EntityManager");
      return entity;
    }
    return null;
  }

  async save(entityId: string): Promise<boolean> {
    const entity = this.registry.find(entityId);
    if (entity) {
      this.lifecycle.transition("Saved");
      EventManager.getInstance().emit(EntityEvents.EntitySaved, { entityId }, "EntityManager");
      return true;
    }
    return false;
  }

  async clone(entityId: string): Promise<Entity | null> {
    const entity = this.registry.find(entityId);
    if (entity) {
      const cloned = this.builder.cloneEntity(entity);
      this.registry.register(cloned);
      EventManager.getInstance().emit(EntityEvents.EntityCloned, { entityId: cloned.id }, "EntityManager");
      return cloned;
    }
    return null;
  }

  remove(entityId: string): boolean {
    const entity = this.registry.find(entityId);
    if (entity) {
      this.registry.unregister(entityId);
      EventManager.getInstance().emit(EntityEvents.EntityRemoved, { entityId }, "EntityManager");
      return true;
    }
    return false;
  }

  list(): Entity[] {
    return this.registry.list();
  }

  info(entityId: string): Entity | undefined {
    return this.registry.find(entityId);
  }

  async validate(entityId: string): Promise<boolean> {
    const entity = this.registry.find(entityId);
    if (entity) {
      const validation = this.validator.validateEntity(entity);
      if (validation.valid) {
        this.lifecycle.transition("Validated");
        EventManager.getInstance().emit(EntityEvents.EntityValidated, { entityId }, "EntityManager");
      }
      return validation.valid;
    }
    return false;
  }

  getHierarchy(entity: Entity): EntityHierarchy {
    return new EntityHierarchy(entity);
  }

  getQuery(): EntityQuery {
    return new EntityQuery(this.registry.list());
  }

  private async createContext(entity: Entity): Promise<EntityContext> {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const frameworkManager = FrameworkManager.getInstance();
    const projectManager = ProjectManager.getInstance();
    const assetManager = await AssetManager.getInstance();
    const sceneManager = await SceneManager.getInstance();
    const worldManager = await WorldManager.getInstance();

    return EntityContextFactory.create(
      runtimeManager,
      workspaceManager,
      projectManager,
      frameworkManager,
      pluginManager,
      packageManager,
      configurationManager,
      this.container,
      eventBus,
      assetManager,
      sceneManager,
      worldManager,
      entity
    );
  }
}
