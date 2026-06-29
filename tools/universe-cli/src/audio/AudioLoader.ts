import { AudioClip } from "./AudioClip.js";
import { AudioCache } from "./AudioCache.js";

export class AudioLoader {
  private cache: AudioCache;
  private loading: Map<string, Promise<AudioClip>> = new Map();

  constructor() {
    this.cache = new AudioCache();
  }

  setCache(cache: AudioCache): void {
    this.cache = cache;
  }

  getCache(): AudioCache {
    return this.cache;
  }

  async load(id: string, loader: (id: string) => Promise<AudioClip>): Promise<AudioClip> {
    const cached = this.cache.get(id);
    if (cached) {
      return cached;
    }

    const existing = this.loading.get(id);
    if (existing) {
      return existing;
    }

    const promise = loader(id);
    this.loading.set(id, promise);

    try {
      const clip = await promise;
      this.cache.add(clip);
      return clip;
    } finally {
      this.loading.delete(id);
    }
  }

  async loadMultiple(ids: string[], loader: (id: string) => Promise<AudioClip>): Promise<AudioClip[]> {
    const promises = ids.map(id => this.load(id, loader));
    return Promise.all(promises);
  }

  unload(id: string): void {
    this.cache.remove(id);
  }

  unloadMultiple(ids: string[]): void {
    for (const id of ids) {
      this.unload(id);
    }
  }

  unloadAll(): void {
    this.cache.clear();
  }

  isLoading(id: string): boolean {
    return this.loading.has(id);
  }

  getLoadingCount(): number {
    return this.loading.size;
  }

  clone(): AudioLoader {
    const clone = new AudioLoader();
    clone.cache = this.cache.clone();
    return clone;
  }
}
