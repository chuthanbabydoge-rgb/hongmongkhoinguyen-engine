import { Shader } from "./Shader.js";

export interface CacheEntry {
  shader: Shader;
  binary: string;
  timestamp: number;
  hits: number;
}

export class ShaderCache {
  private cache = new Map<string, CacheEntry>();

  add(shader: Shader, binary: string = ""): void {
    const entry: CacheEntry = {
      shader,
      binary,
      timestamp: Date.now(),
      hits: 0
    };
    this.cache.set(shader.id, entry);
  }

  get(shaderId: string): CacheEntry | undefined {
    const entry = this.cache.get(shaderId);
    if (entry) {
      entry.hits++;
    }
    return entry;
  }

  remove(shaderId: string): boolean {
    return this.cache.delete(shaderId);
  }

  clear(): void {
    this.cache.clear();
  }

  getStatistics(): { count: number; hits: number } {
    let count = 0;
    let hits = 0;
    for (const entry of this.cache.values()) {
      count++;
      hits += entry.hits;
    }
    return { count, hits };
  }
}
