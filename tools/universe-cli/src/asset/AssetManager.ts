import fs from "node:fs";
import path from "node:path";
import { Asset } from "./Asset.js";
import { AssetRegistry } from "./AssetRegistry.js";
import { AssetLoader } from "./AssetLoader.js";
import { AssetImporterManager } from "./AssetImporter.js";
import { AssetExporterManager } from "./AssetExporter.js";
import { AssetBuilder } from "./AssetBuilder.js";
import { AssetCompilerManager } from "./AssetCompiler.js";
import { AssetPipelineManager } from "./AssetPipeline.js";
import { AssetCacheManager } from "./AssetCache.js";
import { AssetDatabase } from "./AssetDatabase.js";
import { AssetBundleManager } from "./AssetBundle.js";
import { AssetDependencyResolver } from "./AssetDependency.js";
import { AssetValidator } from "./AssetValidator.js";
import { AssetContextFactory, AssetContext } from "./AssetContext.js";
import { AssetLogger } from "./AssetLogger.js";
import { AssetWatcher } from "./AssetWatcher.js";
import { AssetThumbnailGenerator } from "./AssetThumbnail.js";
import { AssetMetadataManager } from "./AssetMetadata.js";
import { AssetSerializer } from "./AssetSerializer.js";
import { AssetResolver } from "./AssetResolver.js";
import { AssetStorage } from "./AssetStorage.js";
import { EventManager } from "../events/EventManager.js";
import { PackageManager } from "../package/PackageManager.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { Container } from "../container/Container.js";
import { WorkspaceManager } from "../workspace/WorkspaceManager.js";
import { RuntimeManager } from "../runtime/RuntimeManager.js";
import { PluginManager } from "../plugin/PluginManager.js";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { ProjectManager } from "../project/ProjectManager.js";
import { TemplateManager } from "../template/TemplateManager.js";

export const AssetEvents = {
  AssetImported: "asset.imported",
  AssetChanged: "asset.changed",
  AssetCompiled: "asset.compiled",
  AssetBundled: "asset.bundled",
  AssetCached: "asset.cached",
  AssetRemoved: "asset.removed",
  AssetValidated: "asset.validated",
  AssetError: "asset.error"
} as const;

export class AssetManager {
  private static instance: AssetManager;
  readonly registry = new AssetRegistry();
  readonly loader: AssetLoader;
  readonly importer: AssetImporterManager;
  readonly exporter: AssetExporterManager;
  readonly builder: AssetBuilder;
  readonly compiler: AssetCompilerManager;
  readonly pipeline: AssetPipelineManager;
  readonly cache = new AssetCacheManager();
  readonly database: AssetDatabase;
  readonly bundleManager = new AssetBundleManager();
  readonly dependencyResolver = new AssetDependencyResolver();
  readonly validator = new AssetValidator();
  readonly watcher = new AssetWatcher();
  readonly thumbnail = new AssetThumbnailGenerator();
  readonly metadata = new AssetMetadataManager();
  readonly serializer = new AssetSerializer();
  readonly resolver = new AssetResolver();
  private storage: AssetStorage;
  private container: Container;

  constructor(
    private readonly assetRoot: string,
    container: Container
  ) {
    this.loader = new AssetLoader(assetRoot);
    this.importer = new AssetImporterManager();
    this.exporter = new AssetExporterManager();
    this.builder = new AssetBuilder();
    this.compiler = new AssetCompilerManager();
    this.pipeline = new AssetPipelineManager();
    this.storage = new AssetStorage(path.join(assetRoot, "storage"));
    this.database = new AssetDatabase(path.join(assetRoot, "database.json"));
    this.container = container;
  }

  static async getInstance(assetRoot?: string, container?: Container): Promise<AssetManager> {
    if (!AssetManager.instance) {
      AssetManager.instance = new AssetManager(
        assetRoot ?? path.join(process.cwd(), "Assets"),
        container ?? new Container()
      );
      await AssetManager.instance.initialize();
    }
    return AssetManager.instance;
  }

  static reset(): void {
    AssetManager.instance = new AssetManager(
      path.join(process.cwd(), "Assets"),
      new Container()
    );
  }

  async initialize(): Promise<void> {
    const registry = await this.loader.loadAll();
    for (const asset of registry.list()) {
      this.registry.register(asset);
    }
  }

  async import(filePath: string, outputPath: string): Promise<boolean> {
    const manifest = await this.importer.import(filePath, outputPath);
    if (manifest) {
      EventManager.getInstance().emit(AssetEvents.AssetImported, { filePath, outputPath }, "AssetManager");
      return true;
    }
    EventManager.getInstance().emit(AssetEvents.AssetError, { error: "Import failed" }, "AssetManager");
    return false;
  }

  async export(assetId: string, outputPath: string): Promise<boolean> {
    const asset = this.registry.find(assetId);
    if (!asset) {
      return false;
    }
    return await this.exporter.export(asset, outputPath);
  }

  async build(): Promise<boolean> {
    const assets = this.registry.list();
    return await this.builder.build(assets);
  }

  async clean(): Promise<boolean> {
    return await this.builder.clean();
  }

  async compile(assetId: string): Promise<boolean> {
    const asset = this.registry.find(assetId);
    if (!asset) {
      return false;
    }
    const success = await this.compiler.compile(asset);
    if (success) {
      EventManager.getInstance().emit(AssetEvents.AssetCompiled, { assetId }, "AssetManager");
    }
    return success;
  }

  async bundle(bundleName: string, outputPath: string): Promise<boolean> {
    const success = await this.bundleManager.build(bundleName, outputPath);
    if (success) {
      EventManager.getInstance().emit(AssetEvents.AssetBundled, { bundleName }, "AssetManager");
    }
    return success;
  }

  async cacheClean(): Promise<void> {
    this.cache.clear();
  }

  async databaseRebuild(): Promise<void> {
    this.database.rebuild();
  }

  async validate(assetId: string): Promise<boolean> {
    const asset = this.registry.find(assetId);
    if (!asset) {
      return false;
    }
    const validation = this.validator.validateAsset(asset);
    if (validation.valid) {
      EventManager.getInstance().emit(AssetEvents.AssetValidated, { assetId }, "AssetManager");
    }
    return validation.valid;
  }

  list(): Asset[] {
    return this.registry.list();
  }

  find(assetId: string): Asset | undefined {
    return this.registry.find(assetId);
  }

  info(assetId: string): Asset | undefined {
    return this.registry.find(assetId);
  }

  remove(assetId: string): boolean {
    const asset = this.registry.find(assetId);
    if (!asset) {
      return false;
    }
    this.registry.unregister(assetId);
    EventManager.getInstance().emit(AssetEvents.AssetRemoved, { assetId }, "AssetManager");
    return true;
  }

  watch(assetId: string, callback: () => void): void {
    const asset = this.registry.find(assetId);
    if (asset) {
      this.watcher.watch(asset.source, callback);
    }
  }

  private async createContext(asset: Asset): Promise<AssetContext> {
    const workspaceManager = this.container.resolve("WorkspaceManager") as WorkspaceManager;
    const runtimeManager = this.container.resolve("RuntimeManager") as RuntimeManager;
    const configurationManager = ConfigurationManager.getInstance();
    const eventBus = EventManager.getInstance();
    const packageManager = PackageManager.getInstance();
    const pluginManager = PluginManager.getInstance();
    const frameworkManager = FrameworkManager.getInstance();
    const projectManager = ProjectManager.getInstance();
    const templateManager = await TemplateManager.getInstance();

    return AssetContextFactory.create(
      runtimeManager,
      workspaceManager,
      projectManager,
      frameworkManager,
      templateManager,
      pluginManager,
      packageManager,
      configurationManager,
      this.container,
      eventBus,
      asset
    );
  }
}
