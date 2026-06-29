import { Component } from "./Component.js";

export class ComponentPool {
  private pools = new Map<string, Component[]>();
  private maxSize = 100;

  acquire(type: string): Component | null {
    const pool = this.pools.get(type);
    if (pool && pool.length > 0) {
      return pool.pop() ?? null;
    }
    return null;
  }

  release(component: Component): void {
    const type = component.type;
    let pool = this.pools.get(type);
    if (!pool) {
      pool = [];
      this.pools.set(type, pool);
    }
    if (pool.length < this.maxSize) {
      pool.push(component);
    }
  }

  clear(): void {
    this.pools.clear();
  }

  setMaxSize(size: number): void {
    this.maxSize = size;
  }

  getPoolSize(type: string): number {
    return this.pools.get(type)?.length ?? 0;
  }
}
