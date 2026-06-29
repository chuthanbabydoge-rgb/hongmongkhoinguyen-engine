import fs from "node:fs";
import path from "node:path";
import { World } from "./World.js";
import { WorldRegistry } from "./WorldRegistry.js";
import { WorldLoader } from "./WorldLoader.js";
import { WorldSaver } from "./WorldSaver.js";
import { WorldSerializer } from "./WorldSerializer.js";
import { WorldBuilder } from "./WorldBuilder.js";
import { WorldFactory } from "./WorldFactory.js";
import { WorldLifecycleManager } from "./WorldLifecycle.js";
import { WorldValidator } from "./WorldValidator.js";
import { WorldDependencyResolver } from "./WorldDependency.js";
import { WorldContextFactory, WorldContext } from "./WorldContext.js";
import { WorldLogger } from "./WorldLogger.js";
import { WorldHierarchy } from "./WorldHierarchy.js";
import { WorldStreaming } from "./WorldStreaming.js";
import { WorldPartition } from "./WorldPartition.js";
import { WorldLODManager } from "./WorldLOD.js";
import { WorldTerrain } from "./WorldTerrain.js";
import { WorldWeather } from "./WorldWeather.js";
import { WorldTime } from "./WorldTime.js";
import { WorldEnvironmentManager } from "./WorldEnvironment.js";
import { WorldNavigation } from "./WorldNavigation.js";
import { WorldSpawnManager } from "./WorldSpawn.js";
import { WorldPortalManager } from "./WorldPortal.js";
import { BaseWorldSDK } from "./WorldAPI.js";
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

export const WorldEvents = {
  WorldCreated: "world.created",
  WorldLoaded: "world.loaded",
  WorldSaved: "world.saved",
  WorldClosed: "world.closed",
  WorldDeleted: "world.deleted",
  WorldValidated: "world.validated",
  StreamingStarted: "world.streaming.started",
  StreamingFinished: "world.streaming.finished",
  ChunkLoaded: "world.chunk.loaded",
  ChunkUnloaded: "world.chunk.unloaded",
  WeatherChanged: "world.weather.changed",
  TimeChanged: "world.time.changed"
} as const;

export class WorldManager extends BaseWorldSDK {
  private static instance: WorldManager;
  readonly registry = new WorldRegistry();
  readonly loader: WorldLoader;
  readonly saver: WorldSaver;
  readonly serializer = new WorldSerializer();
  readonly builder = new WorldBuilder();
  readonly lifecycle = new WorldLifecycleManager();
  readonly validator = new WorldValidator();
  readonly dependencyResolver = new WorldDependencyResolver();
  readonly lodManager = new WorldLODManager();
  readonly weather = new WorldWeather();
  readonly time = new WorldTime();
  readonly spawnManager = new WorldSpawnManager();
  readonly portalManager = new WorldPortalManager();
  private container: Container;

  constructor(
    private readonly worldRoot: string,
    container: Container
  ) {
    super();
    this.loader = new WorldLoader(worldRoot);
    this.saver = new WorldSaver(worldRoot);
    this.container = container;
  }

  static async getInstance(worldRoot?: string, container?: Container): Promise<WorldManager> {
    if (!WorldManager.instance) {
      WorldManager.instance = new WorldManager(
        worldRoot ?? path.join(process.cwd(), "Worlds"),
        container ?? new Container()
      );
      await WorldManager.instance.initialize();
    }
    return WorldManager.instance;
  }

  static reset(): void {
    WorldManager.instance = new WorldManager(
      path.join(process.cwd(), "Worlds"),
      new Container()
    );
  }

  async initialize(): Promise<void> {
    const worldDirs = this.findWorldDirectories();
    for (const dir of worldDirs) {
      const manifestPath = path.join(dir, "hmk-world.json");
      if (fs.existsSync(manifestPath)) {
        const data = await this.loader.load(path.basename(dir));
        if (data) {
          // World would be loaded and registered here
        }
      }
    }
  }

  private findWorldDirectories(): string[] {
    const dirs: string[] = [];
    if (!fs.existsSync(this.worldRoot)) {
      return dirs;
    }

    const entries = fs.readdirSync(this.worldRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        dirs.push(path.join(this.worldRoot, entry.name));
      }
    }

    return dirs;
  }

  async create(name: string, displayName: string): Promise<World | null> {
    const world = WorldFactory.createEmpty(name, displayName);
    this.registry.register(world);
    this.lifecycle.setState("Created");
    EventManager.getInstance().emit(WorldEvents.WorldCreated, { worldId: world.id }, "WorldManager");
    return world;
  }

  async open(worldId: string): Promise<World | null> {
    const world = this.registry.find(worldId);
    if (world) {
      this.lifecycle.transition("Opened");
      EventManager.getInstance().emit(WorldEvents.WorldLoaded, { worldId }, "WorldManager");
      return world;
    }
    return null;
  }

  async save(worldId: string): Promise<boolean> {
    const world = this.registry.find(worldId);
    if (world) {
      this.lifecycle.transition("Saved");
      EventManager.getInstance().emit(WorldEvents.WorldSaved, { worldId }, "WorldManager");
      return true;
    }
    return false;
  }

  async close(worldId: string): Promise<boolean> {
    const world = this.registry.find(worldId);
    if (world) {
      this.lifecycle.transition("Closed");
      EventManager.getInstance().emit(WorldEvents.WorldClosed, { worldId }, "WorldManager");
      return true;
    }
    return false;
  }

  list(): World[] {
    return this.registry.list();
  }

  info(worldId: string): World | undefined {
    return this.registry.find(worldId);
  }

  async validate(worldId: string): Promise<boolean> {
    const world = this.registry.find(worldId);
    if (world) {
      const validation = this.validator.validateWorld(world);
      if (validation.valid) {
        this.lifecycle.transition("Validated");
        EventManager.getInstance().emit(WorldEvents.WorldValidated, { worldId }, "WorldManager");
      }
      return validation.valid;
    }
    return false;
  }

  async build(worldId: string): Promise<boolean> {
    const world = this.registry.find(worldId);
    if (world) {
      return true;
    }
    return false;
  }

  async clone(worldId: string): Promise<World | null> {
    const world = this.registry.find(worldId);
    if (world) {
      const cloned = this.builder.cloneWorld(world);
      this.registry.register(cloned);
      EventManager.getInstance().emit(WorldEvents.WorldCreated, { worldId: cloned.id }, "WorldManager");
      return cloned;
    }
    return null;
  }

  remove(worldId: string): boolean {
    const world = this.registry.find(worldId);
    if (world) {
      this.registry.unregister(worldId);
      EventManager.getInstance().emit(WorldEvents.WorldDeleted, { worldId }, "WorldManager");
      return true;
    }
    return false;
  }

  getHierarchy(world: World): WorldHierarchy {
    return new WorldHierarchy(world);
  }

  getStreaming(type: "distance" | "trigger" | "portal" | "async" | "background"): WorldStreaming {
    return new WorldStreaming(type);
  }

  getPartition(type: "grid" | "quad_tree" | "octree" | "custom"): WorldPartition {
    return new WorldPartition(type);
  }

  getTerrain(type: "heightmap" | "voxel" | "procedural" | "mesh"): WorldTerrain {
    return new WorldTerrain(type);
  }

  getNavigation(type: "navmesh" | "path" | "waypoint" | "region" | "portal"): WorldNavigation {
    return new WorldNavigation(type);
  }

  private async createContext(world: World): Promise<WorldContext> {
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

    return WorldContextFactory.create(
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
      world
    );
  }
}
