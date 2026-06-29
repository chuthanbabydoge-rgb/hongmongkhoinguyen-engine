import { Lifecycle, LifecycleStatus } from "./Lifecycle";
import { LifecycleRegistry } from "./LifecycleRegistry";
import { LifecycleExecutor } from "./LifecycleExecutor";
import { LifecycleLogger } from "./LifecycleLogger";

export class LifecycleManager {
  readonly registry = new LifecycleRegistry();
  readonly executor = new LifecycleExecutor();
  readonly logger = new LifecycleLogger();

  static async create(): Promise<LifecycleManager> {
    const manager = new LifecycleManager();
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
    const entries: Array<{ name: string; status: LifecycleStatus }> = [];
    this.registry.list().forEach((lifecycle) => {
      entries.push({
        name: lifecycle.constructor.name,
        status: lifecycle.status()
      });
    });
    return entries;
  }
}
