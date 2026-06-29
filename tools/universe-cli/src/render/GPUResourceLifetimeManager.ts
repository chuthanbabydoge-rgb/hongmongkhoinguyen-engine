export enum ResourceLifetime {
  Transient = "transient",
  Persistent = "persistent",
  FrameGraph = "frameGraph"
}

export interface GPUResource {
  id: string;
  type: "texture" | "buffer" | "renderTarget";
  lifetime: ResourceLifetime;
  size: number;
  lastUsed: number;
  refCount: number;
}

export class GPUResourceLifetimeManager {
  private resources = new Map<string, GPUResource>();
  private memoryBudget = 1024; // MB
  private currentUsage = 0;

  allocate(resource: GPUResource): boolean {
    if (this.currentUsage + resource.size > this.memoryBudget) {
      this.evictResources(resource.size);
    }

    if (this.currentUsage + resource.size <= this.memoryBudget) {
      this.resources.set(resource.id, resource);
      this.currentUsage += resource.size;
      resource.lastUsed = Date.now();
      resource.refCount = 1;
      return true;
    }

    return false;
  }

  deallocate(resourceId: string): boolean {
    const resource = this.resources.get(resourceId);
    if (resource) {
      resource.refCount--;
      if (resource.refCount <= 0) {
        this.currentUsage -= resource.size;
        this.resources.delete(resourceId);
      }
      return true;
    }
    return false;
  }

  acquire(resourceId: string): boolean {
    const resource = this.resources.get(resourceId);
    if (resource) {
      resource.refCount++;
      resource.lastUsed = Date.now();
      return true;
    }
    return false;
  }

  release(resourceId: string): boolean {
    return this.deallocate(resourceId);
  }

  private evictResources(requiredSize: number): void {
    const sorted = Array.from(this.resources.values())
      .filter(r => r.lifetime === ResourceLifetime.Transient)
      .sort((a, b) => a.lastUsed - b.lastUsed);

    let freed = 0;
    for (const resource of sorted) {
      if (freed >= requiredSize) break;
      
      this.currentUsage -= resource.size;
      this.resources.delete(resource.id);
      freed += resource.size;
    }
  }

  setMemoryBudget(budget: number): void {
    this.memoryBudget = budget;
  }

  getMemoryBudget(): number {
    return this.memoryBudget;
  }

  getCurrentUsage(): number {
    return this.currentUsage;
  }

  getStatistics(): { total: number; transient: number; persistent: number; frameGraph: number } {
    let transient = 0;
    let persistent = 0;
    let frameGraph = 0;

    for (const resource of this.resources.values()) {
      switch (resource.lifetime) {
        case ResourceLifetime.Transient:
          transient++;
          break;
        case ResourceLifetime.Persistent:
          persistent++;
          break;
        case ResourceLifetime.FrameGraph:
          frameGraph++;
          break;
      }
    }

    return {
      total: this.resources.size,
      transient,
      persistent,
      frameGraph
    };
  }

  clear(): void {
    this.resources.clear();
    this.currentUsage = 0;
  }
}
