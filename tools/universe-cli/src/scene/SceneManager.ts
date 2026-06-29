import fs from "node:fs";
import path from "node:path";
import { Scene } from "./Scene.js";
import { SceneRegistry } from "./SceneRegistry.js";
import { SceneLoader } from "./SceneLoader.js";
import { SceneSaver } from "./SceneSaver.js";
import { SceneSerializer } from "./SceneSerializer.js";
import { SceneBuilder } from "./SceneBuilder.js";
import { SceneFactory } from "./SceneFactory.js";
import { SceneLifecycleManager } from "./SceneLifecycle.js";
import { SceneValidator } from "./SceneValidator.js";
import { SceneDependencyResolver } from "./SceneDependency.js";
import { SceneContextFactory, SceneContext } from "./SceneContext.js";
import { SceneLogger } from "./SceneLogger.js";
import { SceneGraph } from "./SceneGraph.js";
import { SceneHierarchy } from "./SceneHierarchy.js";
import { ScenePrefabManager } from "./ScenePrefab.js";
import { BaseSceneSDK } from "./SceneAPI.js";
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

export const SceneEvents = {
  SceneCreated: "scene.created",
  SceneLoaded: "scene.loaded",
  SceneSaved: "scene.saved",
  SceneClosed: "scene.closed",
  SceneDeleted: "scene.deleted",
  SceneValidated: "scene.validated",
  NodeCreated: "scene.node.created",
  NodeRemoved: "scene.node.removed",
  ComponentAdded: "scene.component.added",
  ComponentRemoved: "scene.component.removed"
} as const;

export class SceneManager extends BaseSceneSDK {
  private static instance: SceneManager;
  readonly registry = new SceneRegistry();
  readonly loader: SceneLoader;
  readonly saver: SceneSaver;
  readonly serializer = new SceneSerializer();
  readonly builder = new SceneBuilder();
  readonly lifecycle = new SceneLifecycleManager();
  readonly validator = new SceneValidator();
  readonly dependencyResolver = new SceneDependencyResolver();
  readonly prefabManager = new ScenePrefabManager();
  private container: Container;

  constructor(
    private readonly sceneRoot: string,
    container: Container
  ) {
    super();
    this.loader = new SceneLoader(sceneRoot);
    this.saver = new SceneSaver(sceneRoot);
    this.container = container;
  }

  static async getInstance(sceneRoot?: string, container?: Container): Promise<SceneManager> {
    if (!SceneManager.instance) {
      SceneManager.instance = new SceneManager(
        sceneRoot ?? path.join(process.cwd(), "Scenes"),
        container ?? new Container()
      );
      await SceneManager.instance.initialize();
    }
    return SceneManager.instance;
  }

  static reset(): void {
    SceneManager.instance = new SceneManager(
      path.join(process.cwd(), "Scenes"),
      new Container()
    );
  }

  async initialize(): Promise<void> {
    const sceneDirs = this.findSceneDirectories();
    for (const dir of sceneDirs) {
      const manifestPath = path.join(dir, "hmk-scene.json");
      if (fs.existsSync(manifestPath)) {
        const data = await this.loader.load(path.basename(dir));
        if (data) {
          // Scene would be loaded and registered here
        }
      }
    }
  }

  private findSceneDirectories(): string[] {
    const dirs: string[] = [];
    if (!fs.existsSync(this.sceneRoot)) {
      return dirs;
    }

    const entries = fs.readdirSync(this.sceneRoot, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        dirs.push(path.join(this.sceneRoot, entry.name));
      }
    }

    return dirs;
  }

  async create(name: string): Promise<Scene | null> {
    const scene = SceneFactory.createEmpty(name);
    this.registry.register(scene);
    this.lifecycle.setState("Created");
    EventManager.getInstance().emit(SceneEvents.SceneCreated, { sceneId: scene.id }, "SceneManager");
    return scene;
  }

  async open(sceneId: string): Promise<Scene | null> {
    const scene = this.registry.find(sceneId);
    if (scene) {
      this.lifecycle.transition("Opened");
      EventManager.getInstance().emit(SceneEvents.SceneLoaded, { sceneId }, "SceneManager");
      return scene;
    }
    return null;
  }

  async save(sceneId: string): Promise<boolean> {
    const scene = this.registry.find(sceneId);
    if (scene) {
      this.lifecycle.transition("Saved");
      EventManager.getInstance().emit(SceneEvents.SceneSaved, { sceneId }, "SceneManager");
      return true;
    }
    return false;
  }

  async close(sceneId: string): Promise<boolean> {
    const scene = this.registry.find(sceneId);
    if (scene) {
      this.lifecycle.transition("Closed");
      EventManager.getInstance().emit(SceneEvents.SceneClosed, { sceneId }, "SceneManager");
      return true;
    }
    return false;
  }

  list(): Scene[] {
    return this.registry.list();
  }

  info(sceneId: string): Scene | undefined {
    return this.registry.find(sceneId);
  }

  async validate(sceneId: string): Promise<boolean> {
    const scene = this.registry.find(sceneId);
    if (scene) {
      const validation = this.validator.validateScene(scene);
      if (validation.valid) {
        this.lifecycle.transition("Validated");
        EventManager.getInstance().emit(SceneEvents.SceneValidated, { sceneId }, "SceneManager");
      }
      return validation.valid;
    }
    return false;
  }

  async build(sceneId: string): Promise<boolean> {
    const scene = this.registry.find(sceneId);
    if (scene) {
      return true;
    }
    return false;
  }

  async clone(sceneId: string): Promise<Scene | null> {
    const scene = this.registry.find(sceneId);
    if (scene) {
      const cloned = this.builder.cloneScene(scene);
      this.registry.register(cloned);
      EventManager.getInstance().emit(SceneEvents.SceneCreated, { sceneId: cloned.id }, "SceneManager");
      return cloned;
    }
    return null;
  }

  remove(sceneId: string): boolean {
    const scene = this.registry.find(sceneId);
    if (scene) {
      this.registry.unregister(sceneId);
      EventManager.getInstance().emit(SceneEvents.SceneDeleted, { sceneId }, "SceneManager");
      return true;
    }
    return false;
  }

  getGraph(scene: Scene): SceneGraph {
    return new SceneGraph(scene.rootNode as any);
  }

  getHierarchy(scene: Scene): SceneHierarchy {
    return new SceneHierarchy(scene.rootNode as any);
  }

  private async createContext(scene: Scene): Promise<SceneContext> {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const frameworkManager = FrameworkManager.getInstance();
    const projectManager = ProjectManager.getInstance();
    const assetManager = await AssetManager.getInstance();

    return SceneContextFactory.create(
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
      scene
    );
  }
}
