import { Material } from "./Material.js";

export class MaterialCache {
  private cache = new Map<string, Material>();
  private accessCount = new Map<string, number>();
  private lastAccess = new Map<string, number>();

  add(material: Material): void {
    this.cache.set(material.id, material);
    this.accessCount.set(material.id, 0);
    this.lastAccess.set(material.id, Date.now());
  }

  get(materialId: string): Material | undefined {
    const material = this.cache.get(materialId);
    if (material) {
      this.accessCount.set(materialId, (this.accessCount.get(materialId) || 0) + 1);
      this.lastAccess.set(materialId, Date.now());
    }
    return material;
  }

  remove(materialId: string): boolean {
    this.accessCount.delete(materialId);
    this.lastAccess.delete(materialId);
    return this.cache.delete(materialId);
  }

  has(materialId: string): boolean {
    return this.cache.has(materialId);
  }

  clear(): void {
    this.cache.clear();
    this.accessCount.clear();
    this.lastAccess.clear();
  }

  size(): number {
    return this.cache.size;
  }

  getAccessCount(materialId: string): number {
    return this.accessCount.get(materialId) || 0;
  }

  getLastAccess(materialId: string): number {
    return this.lastAccess.get(materialId) || 0;
  }

  getStatistics(): { size: number; totalAccess: number } {
    let totalAccess = 0;
    for (const count of this.accessCount.values()) {
      totalAccess += count;
    }
    return {
      size: this.cache.size,
      totalAccess
    };
  }

  evictLRU(count: number = 1): number {
    const sorted = Array.from(this.lastAccess.entries())
      .sort((a, b) => a[1] - b[1])
      .slice(0, count);
    
    let evicted = 0;
    for (const [materialId] of sorted) {
      if (this.remove(materialId)) {
        evicted++;
      }
    }
    return evicted;
  }
}
