import { AudioClip } from "./AudioClip.js";

export class AudioCache {
  private cache: Map<string, AudioClip> = new Map();
  private maxSize: number;
  private currentSize: number;
  private enabled: boolean;

  constructor(maxSize: number = 100 * 1024 * 1024) {
    this.maxSize = maxSize;
    this.currentSize = 0;
    this.enabled = true;
  }

  setMaxSize(size: number): void {
    this.maxSize = size;
    this.evictIfNeeded();
  }

  getMaxSize(): number {
    return this.maxSize;
  }

  getCurrentSize(): number {
    return this.currentSize;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  add(clip: AudioClip): void {
    if (!this.enabled) {
      return;
    }

    const existing = this.cache.get(clip.id);
    if (existing) {
      this.currentSize -= existing.getSize();
    }

    this.cache.set(clip.id, clip);
    this.currentSize += clip.getSize();

    this.evictIfNeeded();
  }

  get(id: string): AudioClip | undefined {
    return this.cache.get(id);
  }

  remove(id: string): void {
    const clip = this.cache.get(id);
    if (clip) {
      this.currentSize -= clip.getSize();
      this.cache.delete(id);
    }
  }

  clear(): void {
    this.cache.clear();
    this.currentSize = 0;
  }

  has(id: string): boolean {
    return this.cache.has(id);
  }

  size(): number {
    return this.cache.size;
  }

  getUsage(): number {
    return this.currentSize / this.maxSize;
  }

  private evictIfNeeded(): void {
    while (this.currentSize > this.maxSize && this.cache.size > 0) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) {
        const clip = this.cache.get(firstKey);
        if (clip) {
          this.currentSize -= clip.getSize();
        }
        this.cache.delete(firstKey);
      }
    }
  }

  clone(): AudioCache {
    const clone = new AudioCache(this.maxSize);
    clone.enabled = this.enabled;
    return clone;
  }
}
