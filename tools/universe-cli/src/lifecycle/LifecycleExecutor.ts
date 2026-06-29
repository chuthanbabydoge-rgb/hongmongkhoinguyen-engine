import { Lifecycle } from "./Lifecycle.js";
import { LifecycleLogger } from "./LifecycleLogger.js";

export class LifecycleExecutor {
  constructor(private readonly logger = new LifecycleLogger()) {}

  async execute(target: Lifecycle, action: keyof Pick<Lifecycle, "initialize" | "load" | "start" | "stop" | "restart" | "destroy">): Promise<void> {
    const startedAt = Date.now();
    this.logger.start(`${String(action)}:${target.constructor.name}`);
    try {
      await target[action]();
      this.logger.success(`${String(action)}:${target.constructor.name}`);
    } catch (error) {
      this.logger.failed(`${String(action)}:${target.constructor.name}`);
      throw error;
    } finally {
      this.logger.time(`${String(action)}:${target.constructor.name}:${Date.now() - startedAt}ms`);
    }
  }

  async executeAll(targets: Lifecycle[], action: keyof Pick<Lifecycle, "initialize" | "load" | "start" | "stop" | "restart" | "destroy">): Promise<void> {
    for (const target of targets) {
      await this.execute(target, action);
    }
  }

  async rollback(target: Lifecycle, action: keyof Pick<Lifecycle, "initialize" | "load" | "start" | "stop" | "restart" | "destroy">): Promise<void> {
    this.logger.failed(`rollback:${String(action)}:${target.constructor.name}`);
  }
}
