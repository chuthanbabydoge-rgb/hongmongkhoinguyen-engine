import { Texture, TextureType, createTextureId } from "./Texture.js";
import { TextureRegistry } from "./TextureRegistry.js";
import { TextureImporter } from "./TextureImporter.js";
import { TextureExporter } from "./TextureExporter.js";
import { TextureCompressor } from "./TextureCompressor.js";
import { TextureAtlas } from "./TextureAtlas.js";
import { TextureCache } from "./TextureCache.js";
import { TextureStreaming } from "./TextureStreaming.js";
import { TextureValidator } from "./TextureValidator.js";
import { TextureLifecycle } from "./TextureLifecycle.js";
import { TextureLogger } from "./TextureLogger.js";
import { BaseTextureSDK } from "./TextureAPI.js";
import { EventManager } from "../events/EventManager.js";

export const TextureEvents = {
  TextureImported: "texture.imported",
  TextureLoaded: "texture.loaded",
  TextureStreaming: "texture.streaming",
  TextureCached: "texture.cached",
  TextureUnloaded: "texture.unloaded",
  TextureDestroyed: "texture.destroyed"
} as const;

export class TextureManager extends BaseTextureSDK {
  private static instance: TextureManager;
  readonly registry = new TextureRegistry();
  readonly importer = new TextureImporter();
  readonly exporter = new TextureExporter();
  readonly compressor = new TextureCompressor();
  readonly textureAtlas = new TextureAtlas();
  readonly textureCache = new TextureCache();
  readonly streaming = new TextureStreaming();
  readonly validator = new TextureValidator();
  readonly lifecycle = new TextureLifecycle();

  constructor() {
    super();
  }

  static getInstance(): TextureManager {
    if (!TextureManager.instance) {
      TextureManager.instance = new TextureManager();
    }
    return TextureManager.instance;
  }

  static reset(): void {
    TextureManager.instance = new TextureManager();
  }

  async import(path: string, type: TextureType): Promise<Texture | null> {
    const texture = await this.importer.import(path, type);
    if (texture) {
      this.registry.register(texture);
      EventManager.getInstance().emit(TextureEvents.TextureImported, { textureId: texture.id }, "TextureManager");
    }
    return texture;
  }

  async export(textureId: string, path: string): Promise<boolean> {
    const texture = this.registry.find(textureId);
    if (texture) {
      return await this.exporter.export(texture, path);
    }
    return false;
  }

  async compress(textureId: string, format: string): Promise<boolean> {
    const texture = this.registry.find(textureId);
    if (texture) {
      return await this.compressor.compress(texture, format);
    }
    return false;
  }

  async createAtlas(textureIds: string[]): Promise<Texture | null> {
    const textures = textureIds.map(id => this.registry.find(id)).filter((t): t is Texture => t !== undefined);
    return await this.textureAtlas.create(textures);
  }

  addToCache(textureId: string): boolean {
    const texture = this.registry.find(textureId);
    if (texture) {
      this.textureCache.add(texture);
      EventManager.getInstance().emit(TextureEvents.TextureCached, { textureId }, "TextureManager");
      return true;
    }
    return false;
  }

  stream(textureId: string, priority: number): boolean {
    const texture = this.registry.find(textureId);
    if (texture) {
      this.streaming.load(texture, priority);
      EventManager.getInstance().emit(TextureEvents.TextureStreaming, { textureId }, "TextureManager");
      return true;
    }
    return false;
  }

  validate(textureId: string): boolean {
    const texture = this.registry.find(textureId);
    if (texture) {
      return this.validator.validate(texture).valid;
    }
    return false;
  }

  list(): Texture[] {
    return this.registry.list();
  }

  find(textureId: string): Texture | undefined {
    return this.registry.find(textureId);
  }
}
