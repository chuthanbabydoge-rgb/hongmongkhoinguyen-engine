import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Asset } from "./Asset.js";
import { AssetType, DefaultAssetTypes } from "./AssetTypes.js";
import { AssetDatabase } from "./AssetDatabase.js";
import { AssetCache } from "./AssetCache.js";
import { AssetValidator } from "./AssetValidator.js";
import { AssetSerializer } from "./AssetSerializer.js";
import { AssetImporterRegistry, AssetImporter } from "./AssetImporter.js";
import { AssetExporterRegistry, AssetExporter } from "./AssetExporter.js";
import { AssetPipeline } from "./AssetPipeline.js";
import { AssetBundle } from "./AssetBundle.js";
import { AssetWatcher } from "./AssetWatcher.js";
import { AssetLogger } from "./AssetLogger.js";
import { EventManager } from "../events/EventManager.js";

export const AssetEvents = {
  AssetImporting: "asset.importing",
  AssetImported: "asset.imported",
  AssetUpdated: "asset.updated",
  AssetDeleted: "asset.deleted",
  BundleCreated: "asset.bundle.created",
  BundleLoaded: "asset.bundle.loaded",
  CacheHit: "asset.cache.hit",
  CacheMiss: "asset.cache.miss"
} as const;

export class AssetManager {
  private static instance: AssetManager;
  readonly database: AssetDatabase;
  readonly cache: AssetCache;
  readonly validator = new AssetValidator();
  readonly serializer = new AssetSerializer();
  readonly importerRegistry = new AssetImporterRegistry();
  readonly exporterRegistry = new AssetExporterRegistry();
  readonly pipeline = new AssetPipeline();
  readonly watcher = new AssetWatcher();
  private assetTypes = new Set<AssetType>(DefaultAssetTypes);

  constructor(root: string) {
    this.database = new AssetDatabase(root);
    this.cache = new AssetCache(root);
  }

  static getInstance(root?: string): AssetManager {
    if (!AssetManager.instance) {
      AssetManager.instance = new AssetManager(root ?? process.cwd());
    }
    return AssetManager.instance;
  }

  static reset(): void {
    AssetManager.instance = new AssetManager(process.cwd());
  }

  async import(filePath: string, options: { type?: AssetType; author?: string; tags?: string[] }): Promise<Asset | null> {
    AssetLogger.log(`Importing asset from ${filePath}...`);
    EventManager.getInstance().emit(AssetEvents.AssetImporting, { filePath }, "AssetManager");

    const ext = path.extname(filePath).slice(1);
    const importer = this.importerRegistry.get(ext as any);

    if (!importer) {
      AssetLogger.error(`No importer found for format: ${ext}`);
      return null;
    }

    const result = await importer.import(filePath);
    if (!result.success || !result.asset) {
      AssetLogger.error(`Failed to import asset: ${result.error}`);
      return null;
    }

    const data = fs.readFileSync(filePath);
    const hash = crypto.createHash("sha256").update(data).digest("hex");
    const checksum = crypto.createHash("md5").update(data).digest("hex");

    const asset: Asset = {
      uuid: crypto.randomUUID(),
      name: path.basename(filePath, path.extname(filePath)),
      displayName: path.basename(filePath),
      version: "1.0.0",
      type: options.type ?? "custom",
      author: options.author,
      description: "",
      tags: options.tags ?? [],
      license: undefined,
      checksum,
      hash,
      size: data.length,
      mimeType: this.getMimeType(filePath),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      dependencies: [],
      metadata: {},
      location: { type: "local", path: filePath }
    };

    const validation = this.validator.validateAsset(asset);
    if (!validation.valid) {
      AssetLogger.error(`Asset validation failed: ${validation.errors.join(", ")}`);
      return null;
    }

    this.database.addAsset(asset);
    EventManager.getInstance().emit(AssetEvents.AssetImported, { asset }, "AssetManager");
    AssetLogger.success(`Asset imported: ${asset.name} (${asset.uuid})`);

    return asset;
  }

  async export(uuid: string, outputPath: string, format: string): Promise<boolean> {
    const asset = this.database.getRegistry().get(uuid);
    if (!asset) {
      AssetLogger.error(`Asset not found: ${uuid}`);
      return false;
    }

    const exporter = this.exporterRegistry.get(format as any);
    if (!exporter) {
      AssetLogger.error(`No exporter found for format: ${format}`);
      return false;
    }

    const result = await exporter.export(asset, outputPath);
    if (!result.success) {
      AssetLogger.error(`Failed to export asset: ${result.error}`);
      return false;
    }

    AssetLogger.success(`Asset exported to ${outputPath}`);
    return true;
  }

  async createBundle(name: string, assetUuids: string[], outputPath: string): Promise<boolean> {
    AssetLogger.log(`Creating bundle: ${name}...`);

    const bundle = new AssetBundle(name, "1.0.0");
    
    for (const uuid of assetUuids) {
      const asset = this.database.getRegistry().get(uuid);
      if (asset) {
        const data = this.cache.get(uuid) ?? Buffer.from(AssetSerializer.serialize(asset));
        bundle.addAsset(uuid, data);
      }
    }

    await bundle.save(outputPath);
    EventManager.getInstance().emit(AssetEvents.BundleCreated, { name, outputPath }, "AssetManager");
    AssetLogger.success(`Bundle created: ${outputPath}`);

    return true;
  }

  async loadBundle(bundlePath: string): Promise<boolean> {
    AssetLogger.log(`Loading bundle from ${bundlePath}...`);

    try {
      const bundle = await AssetBundle.load(bundlePath);
      const manifest = bundle.getManifest();

      for (const uuid of manifest.assets) {
        const data = bundle.getAsset(uuid);
        if (data) {
          this.cache.set(uuid, data);
        }
      }

      EventManager.getInstance().emit(AssetEvents.BundleLoaded, { bundlePath }, "AssetManager");
      AssetLogger.success(`Bundle loaded: ${manifest.name}`);
      return true;
    } catch (error) {
      AssetLogger.error(`Failed to load bundle: ${(error as Error).message}`);
      return false;
    }
  }

  validate(uuid: string): { valid: boolean; errors: string[]; warnings: string[] } {
    const asset = this.database.getRegistry().get(uuid);
    if (!asset) {
      return { valid: false, errors: ["Asset not found"], warnings: [] };
    }
    return this.validator.validateAsset(asset);
  }

  list(): Asset[] {
    return this.database.getRegistry().getAll();
  }

  info(uuid: string): Asset | undefined {
    return this.database.getRegistry().get(uuid);
  }

  remove(uuid: string): boolean {
    const asset = this.database.getRegistry().get(uuid);
    if (!asset) {
      return false;
    }

    this.database.removeAsset(uuid);
    this.cache.remove(uuid);
    EventManager.getInstance().emit(AssetEvents.AssetDeleted, { uuid }, "AssetManager");
    AssetLogger.success(`Asset removed: ${uuid}`);

    return true;
  }

  cleanCache(): void {
    this.cache.clear();
    AssetLogger.success("Asset cache cleaned");
  }

  registerAssetType(type: AssetType): void {
    this.assetTypes.add(type);
  }

  registerImporter(importer: AssetImporter): void {
    this.importerRegistry.register(importer);
  }

  registerExporter(exporter: AssetExporter): void {
    this.exporterRegistry.register(exporter);
  }

  getAssetTypes(): AssetType[] {
    return Array.from(this.assetTypes);
  }

  getDependencyGraph() {
    return this.database.getDependencyGraph();
  }

  private getMimeType(filePath: string): string {
    const ext = path.extname(filePath).toLowerCase();
    const mimeTypes: Record<string, string> = {
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".gif": "image/gif",
      ".svg": "image/svg+xml",
      ".pdf": "application/pdf",
      ".json": "application/json",
      ".xml": "application/xml",
      ".txt": "text/plain",
      ".mp3": "audio/mpeg",
      ".mp4": "video/mp4",
      ".wav": "audio/wav"
    };
    return mimeTypes[ext] ?? "application/octet-stream";
  }
}
