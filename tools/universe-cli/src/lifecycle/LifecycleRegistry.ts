import { Lifecycle } from "./Lifecycle.js";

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
}
