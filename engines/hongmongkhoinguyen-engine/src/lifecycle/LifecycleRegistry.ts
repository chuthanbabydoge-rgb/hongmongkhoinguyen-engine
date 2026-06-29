import { Lifecycle } from "./Lifecycle";

export class LifecycleRegistry {
  private readonly items = new Map<string, Lifecycle>();

  register(name: string, lifecycle: Lifecycle): void {
    this.items.set(name, lifecycle);
  }

  remove(name: string): void {
    this.items.delete(name);
  }

  find(name: string): Lifecycle | undefined {
    return this.items.get(name);
  }

  list(): Lifecycle[] {
    return Array.from(this.items.values());
  }

  has(name: string): boolean {
    return this.items.has(name);
  }

  clear(): void {
    this.items.clear();
  }

  size(): number {
    return this.items.size;
  }
}
