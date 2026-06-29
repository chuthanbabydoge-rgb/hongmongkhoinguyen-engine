import { AnimationClip } from "./AnimationClip.js";
import { AnimationClipLibrary } from "./AnimationClipLibrary.js";

export enum StreamingMode {
  BackgroundLoading = "background_loading",
  LODAnimation = "lod_animation",
  MemoryCache = "memory_cache",
  AsyncStreaming = "async_streaming"
}

export class AnimationStreaming {
  private mode: StreamingMode;
  private library: AnimationClipLibrary;
  private cache: Map<string, AnimationClip> = new Map();
  private maxCacheSize: number;
  private loadingQueue: string[] = [];
  private loadedClips: Set<string> = new Set();

  constructor(library: AnimationClipLibrary, mode: StreamingMode = StreamingMode.BackgroundLoading) {
    this.library = library;
    this.mode = mode;
    this.maxCacheSize = 50;
  }

  setMode(mode: StreamingMode): void {
    this.mode = mode;
  }

  getMode(): StreamingMode {
    return this.mode;
  }

  setLibrary(library: AnimationClipLibrary): void {
    this.library = library;
  }

  getLibrary(): AnimationClipLibrary {
    return this.library;
  }

  setMaxCacheSize(size: number): void {
    this.maxCacheSize = Math.max(1, size);
  }

  getMaxCacheSize(): number {
    return this.maxCacheSize;
  }

  async loadClip(clipId: string): Promise<AnimationClip | null> {
    if (this.cache.has(clipId)) {
      return this.cache.get(clipId) || null;
    }

    if (this.loadedClips.has(clipId)) {
      const clip = this.library.getClip(clipId);
      if (clip) {
        this.cache.set(clipId, clip);
        this.evictIfNeeded();
        return clip;
      }
    }

    return this.loadClipAsync(clipId);
  }

  private async loadClipAsync(clipId: string): Promise<AnimationClip | null> {
    return new Promise((resolve) => {
      this.loadingQueue.push(clipId);
      
      setTimeout(() => {
        const clip = this.library.getClip(clipId);
        if (clip) {
          this.cache.set(clipId, clip);
          this.loadedClips.add(clipId);
          this.evictIfNeeded();
        }
        this.loadingQueue = this.loadingQueue.filter(id => id !== clipId);
        resolve(clip || null);
      }, 100);
    });
  }

  unloadClip(clipId: string): void {
    this.cache.delete(clipId);
    this.loadedClips.delete(clipId);
  }

  preloadClip(clipId: string): void {
    if (!this.loadedClips.has(clipId) && !this.loadingQueue.includes(clipId)) {
      this.loadClip(clipId);
    }
  }

  preloadClips(clipIds: string[]): void {
    for (const clipId of clipIds) {
      this.preloadClip(clipId);
    }
  }

  getClip(clipId: string): AnimationClip | null {
    return this.cache.get(clipId) || null;
  }

  isClipLoaded(clipId: string): boolean {
    return this.cache.has(clipId);
  }

  isClipLoading(clipId: string): boolean {
    return this.loadingQueue.includes(clipId);
  }

  getLoadingQueue(): string[] {
    return [...this.loadingQueue];
  }

  getCacheSize(): number {
    return this.cache.size;
  }

  clearCache(): void {
    this.cache.clear();
  }

  private evictIfNeeded(): void {
    while (this.cache.size > this.maxCacheSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        this.cache.delete(firstKey);
      }
    }
  }

  getLoadedClips(): AnimationClip[] {
    return Array.from(this.cache.values());
  }

  getCacheInfo(): { size: number; maxSize: number; loading: number } {
    return {
      size: this.cache.size,
      maxSize: this.maxCacheSize,
      loading: this.loadingQueue.length
    };
  }

  clone(): AnimationStreaming {
    const clone = new AnimationStreaming(this.library, this.mode);
    clone.maxCacheSize = this.maxCacheSize;
    clone.cache = new Map(this.cache);
    clone.loadingQueue = [...this.loadingQueue];
    clone.loadedClips = new Set(this.loadedClips);
    return clone;
  }
}
