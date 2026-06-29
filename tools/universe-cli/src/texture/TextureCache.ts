import { Texture } from "./Texture.js";

export interface CacheEntry {
  texture: Texture;
  lastAccess: number;
  accessCount: number;
  size: number;
}

export class TextureCache {
  private cache = new Map<string, CacheEntry>();
  private maxSize = 100;
  private memoryLimit = 512; // MB

  add(texture: Texture): void {
    const entry: CacheEntry = {
      texture,
      lastAccess: Date.now(),
      accessCount: 1,
      size: this.calculateSize(texture)
    };
    this.cache.set(texture.id, entry);
    this.evictIfNeeded();
  }

  get(textureId: string): Texture | undefined {
    const entry = this.cache.get(textureId);
    if (entry) {
      entry.lastAccess = Date.now();
      entry.accessCount++;
      return entry.texture;
    }
    return undefined;
  }

  unload(textureId: string): boolean {
    return this.cache.delete(textureId);
  }

  evict(): void {
    const entries = Array.from(this.cache.entries());
    entries.sort((a, b) => a[1].lastAccess - b[1].lastAccess);
    
    while (this.shouldEvict() && entries.length > 0) {
      const [id] = entries.shift()!;
      this.cache.delete(id);
    }
  }

  clean(): void {
    this.evict();
  }

  getStatistics(): { count: number; size: number } {
    let count = 0;
    let size = 0;
    for (const entry of this.cache.values()) {
      count++;
      size += entry.size;
    }
    return { count, size };
  }

  setMaxSize(size: number): void {
    this.maxSize = size;
  }

  setMemoryLimit(limit: number): void {
    this.memoryLimit = limit;
  }

  clear(): void {
    this.cache.clear();
  }

  private calculateSize(texture: Texture): number {
    return (texture.width * texture.height * 4) / (1024 * 1024); // Approximate MB
  }

  private shouldEvict(): boolean {
    const stats = this.getStatistics();
    return stats.count > this.maxSize || stats.size > this.memoryLimit;
  }

  private evictIfNeeded(): void {
    if (this.shouldEvict()) {
      this.evict();
    }
  }
}
