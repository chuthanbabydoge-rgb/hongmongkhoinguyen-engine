import { Lifecycle, LifecycleStatus } from "./Lifecycle.js";
import { Container } from "../container/Container.js";
import { LifecycleExecutor } from "./LifecycleExecutor.js";
import { LifecycleRegistry } from "./LifecycleRegistry.js";
import { LifecycleLogger } from "./LifecycleLogger.js";

export class LifecycleManager {
  private container?: Container;
  readonly registry = new LifecycleRegistry();
  readonly executor = new LifecycleExecutor();
  readonly logger = new LifecycleLogger();

  static async create(container?: Container): Promise<LifecycleManager> {
    const manager = new LifecycleManager();
    if (container) {
      manager.container = container;
    }
    return manager;
  }

  register(name: string, lifecycle: Lifecycle): void {
    this.registry.register(name, lifecycle);
  }

  remove(name: string): void {
    this.registry.remove(name);
  }

  find(name: string): Lifecycle | undefined {
    return this.registry.find(name);
  }

  list(): Lifecycle[] {
    return this.registry.list();
  }

  async initializeAll(): Promise<void> {
    await this.executor.executeAll(this.list(), "initialize");
  }

  async loadAll(): Promise<void> {
    await this.executor.executeAll(this.list(), "load");
  }

  async startAll(): Promise<void> {
    await this.executor.executeAll(this.list(), "start");
  }

  async stopAll(): Promise<void> {
    await this.executor.executeAll(this.list(), "stop");
  }

  async restartAll(): Promise<void> {
    await this.executor.executeAll(this.list(), "restart");
  }

  async destroyAll(): Promise<void> {
    await this.executor.executeAll(this.list(), "destroy");
  }

  status(): Array<{ name: string; status: LifecycleStatus }> {
    return this.list().map((item, index) => ({
      name: `component-${index + 1}`,
      status: item.status()
    }));
  }
}
