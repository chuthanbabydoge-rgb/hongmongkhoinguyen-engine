import { AnimationClip } from "./AnimationClip.js";
import { AnimationClipLibrary } from "./AnimationClipLibrary.js";
import { AnimationRegistry } from "./AnimationRegistry.js";
import { AnimationLoader } from "./AnimationLoader.js";
import { AnimationExporter, ExportFormat } from "./AnimationExporter.js";
import { AnimationStreaming } from "./AnimationStreaming.js";
import { AnimationCompression } from "./AnimationCompression.js";

export class AnimationManager {
  private static instance: AnimationManager;
  private library: AnimationClipLibrary;
  private registry: AnimationRegistry;
  private loader: AnimationLoader;
  private exporter: AnimationExporter;
  private streaming: AnimationStreaming;
  private compression: AnimationCompression;

  private constructor() {
    this.library = new AnimationClipLibrary();
    this.registry = AnimationRegistry.getInstance();
    this.loader = new AnimationLoader(this.library);
    this.exporter = new AnimationExporter();
    this.streaming = new AnimationStreaming(this.library);
    this.compression = new AnimationCompression();
  }

  static getInstance(): AnimationManager {
    if (!AnimationManager.instance) {
      AnimationManager.instance = new AnimationManager();
    }
    return AnimationManager.instance;
  }

  getLibrary(): AnimationClipLibrary {
    return this.library;
  }

  getRegistry(): AnimationRegistry {
    return this.registry;
  }

  getLoader(): AnimationLoader {
    return this.loader;
  }

  getExporter(): AnimationExporter {
    return this.exporter;
  }

  getStreaming(): AnimationStreaming {
    return this.streaming;
  }

  getCompression(): AnimationCompression {
    return this.compression;
  }

  async loadAnimation(filePath: string): Promise<AnimationClip | null> {
    const clip = await this.loader.load(filePath);
    if (clip) {
      this.registry.registerClip(clip);
    }
    return clip;
  }

  loadAnimationSync(filePath: string): AnimationClip | null {
    const clip = this.loader.loadSync(filePath);
    if (clip) {
      this.registry.registerClip(clip);
    }
    return clip;
  }

  async exportAnimation(clip: AnimationClip, filePath: string, format: ExportFormat): Promise<boolean> {
    this.exporter.setFormat(format);
    return await this.exporter.export(clip, filePath);
  }

  exportAnimationSync(clip: AnimationClip, filePath: string, format: ExportFormat): boolean {
    this.exporter.setFormat(format);
    return this.exporter.exportSync(clip, filePath);
  }

  compressAnimation(clip: AnimationClip): AnimationClip {
    return this.compression.compress(clip);
  }

  async preloadAnimation(clipId: string): Promise<void> {
    await this.streaming.loadClip(clipId);
  }

  preloadAnimationSync(clipId: string): void {
    this.streaming.preloadClip(clipId);
  }

  getAnimation(clipId: string): AnimationClip | null {
    return this.streaming.getClip(clipId) || this.library.getClip(clipId) || null;
  }

  unloadAnimation(clipId: string): void {
    this.streaming.unloadClip(clipId);
  }

  clearCache(): void {
    this.streaming.clearCache();
  }

  getCacheInfo(): any {
    return this.streaming.getCacheInfo();
  }

  getStatistics(): ManagerStatistics {
    const registryStats = this.registry.getStatistics();
    const cacheInfo = this.streaming.getCacheInfo();
    
    return {
      ...registryStats,
      cacheSize: cacheInfo.size,
      cacheMaxSize: cacheInfo.maxSize,
      loadingCount: cacheInfo.loading
    };
  }

  shutdown(): void {
    this.streaming.clearCache();
    this.loader.clearCache();
  }
}

export interface ManagerStatistics {
  animationCount: number;
  clipCount: number;
  skeletonCount: number;
  avatarCount: number;
  controllerCount: number;
  cacheSize: number;
  cacheMaxSize: number;
  loadingCount: number;
}
