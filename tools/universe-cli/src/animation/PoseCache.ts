import { AnimationPose } from "./AnimationPose.js";

export class PoseCache {
  private cache: Map<string, CachedPose> = new Map();
  private maxSize: number;
  private hitCount: number = 0;
  private missCount: number = 0;

  constructor(maxSize: number = 100) {
    this.maxSize = Math.max(1, maxSize);
  }

  setMaxSize(size: number): void {
    this.maxSize = Math.max(1, size);
    this.evictIfNeeded();
  }

  getMaxSize(): number {
    return this.maxSize;
  }

  set(key: string, pose: AnimationPose, priority: number = 0): void {
    const cachedPose: CachedPose = {
      pose: pose.clone(),
      timestamp: Date.now(),
      priority: priority,
      accessCount: 0
    };

    this.cache.set(key, cachedPose);
    this.evictIfNeeded();
  }

  get(key: string): AnimationPose | null {
    const cached = this.cache.get(key);
    if (cached) {
      cached.accessCount++;
      cached.timestamp = Date.now();
      this.hitCount++;
      return cached.pose.clone();
    }
    this.missCount++;
    return null;
  }

  has(key: string): boolean {
    return this.cache.has(key);
  }

  remove(key: string): void {
    this.cache.delete(key);
  }

  clear(): void {
    this.cache.clear();
    this.hitCount = 0;
    this.missCount = 0;
  }

  getSize(): number {
    return this.cache.size;
  }

  getHitCount(): number {
    return this.hitCount;
  }

  getMissCount(): number {
    return this.missCount;
  }

  getHitRate(): number {
    const total = this.hitCount + this.missCount;
    return total > 0 ? this.hitCount / total : 0;
  }

  private evictIfNeeded(): void {
    while (this.cache.size > this.maxSize) {
      this.evictLeastRecentlyUsed();
    }
  }

  private evictLeastRecentlyUsed(): void {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;

    for (const entry of this.cache.entries()) {
      if (entry[1].timestamp < oldestTime) {
        oldestTime = entry[1].timestamp;
        oldestKey = entry[0];
      }
    }

    if (oldestKey) {
      this.cache.delete(oldestKey);
    }
  }

  evictLowPriority(): void {
    const entries = Array.from(this.cache.entries());
    entries.sort((a, b) => a[1].priority - b[1].priority);

    const toRemove = Math.floor(this.cache.size * 0.25);
    for (let i = 0; i < toRemove; i++) {
      this.cache.delete(entries[i][0]);
    }
  }

  evictStale(maxAge: number): void {
    const now = Date.now();
    const staleKeys: string[] = [];

    for (const [key, cached] of this.cache.entries()) {
      if (now - cached.timestamp > maxAge) {
        staleKeys.push(key);
      }
    }

    for (const key of staleKeys) {
      this.cache.delete(key);
    }
  }

  getCacheInfo(): CacheInfo {
    return {
      size: this.cache.size,
      maxSize: this.maxSize,
      hitCount: this.hitCount,
      missCount: this.missCount,
      hitRate: this.getHitRate()
    };
  }

  clone(): PoseCache {
    const clone = new PoseCache(this.maxSize);
    clone.cache = new Map();
    for (const [key, value] of this.cache.entries()) {
      clone.cache.set(key, {
        pose: value.pose.clone(),
        timestamp: value.timestamp,
        priority: value.priority,
        accessCount: value.accessCount
      });
    }
    clone.hitCount = this.hitCount;
    clone.missCount = this.missCount;
    return clone;
  }
}

export interface CachedPose {
  pose: AnimationPose;
  timestamp: number;
  priority: number;
  accessCount: number;
}

export interface CacheInfo {
  size: number;
  maxSize: number;
  hitCount: number;
  missCount: number;
  hitRate: number;
}
