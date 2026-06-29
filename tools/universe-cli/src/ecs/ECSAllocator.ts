export class ECSAllocator {
  private pool = new Map<string, unknown[]>();
  private maxSize = 100;

  acquire(type: string): unknown | null {
    const pool = this.pool.get(type);
    if (pool && pool.length > 0) {
      return pool.pop() ?? null;
    }
    return null;
  }

  release(type: string, object: unknown): void {
    let pool = this.pool.get(type);
    if (!pool) {
      pool = [];
      this.pool.set(type, pool);
    }
    if (pool.length < this.maxSize) {
      pool.push(object);
    }
  }

  clear(): void {
    this.pool.clear();
  }

  setMaxSize(size: number): void {
    this.maxSize = size;
  }

  getPoolSize(type: string): number {
    return this.pool.get(type)?.length ?? 0;
  }
}
