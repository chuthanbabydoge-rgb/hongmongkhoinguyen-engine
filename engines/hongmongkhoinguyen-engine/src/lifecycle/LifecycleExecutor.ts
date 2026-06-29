import { Lifecycle } from "./Lifecycle";
import { LifecycleLogger } from "./LifecycleLogger";

export class LifecycleExecutor {
  constructor(private readonly logger = new LifecycleLogger()) {}

  async execute(target: Lifecycle, action: keyof Pick<Lifecycle, "initialize" | "load" | "start" | "stop" | "restart" | "destroy">): Promise<void> {
    const startedAt = Date.now();
    const targetName = target.constructor.name;
    this.logger.start(`${String(action)}:${targetName}`);
    try {
      await target[action]();
      this.logger.success(`${String(action)}:${targetName}`);
    } catch (error) {
      this.logger.failed(`${String(action)}:${targetName}`);
      throw error;
    } finally {
      const duration = Date.now() - startedAt;
      this.logger.time(`${String(action)}:${targetName}:${duration}ms`);
    }
  }

  async executeAll(targets: Lifecycle[], action: keyof Pick<Lifecycle, "initialize" | "load" | "start" | "stop" | "restart" | "destroy">): Promise<void> {
    for (const target of targets) {
      await this.execute(target, action);
    }
  }

  async rollback(target: Lifecycle, action: keyof Pick<Lifecycle, "initialize" | "load" | "start" | "stop" | "restart" | "destroy">): Promise<void> {
    const targetName = target.constructor.name;
    this.logger.failed(`rollback:${String(action)}:${targetName}`);
    try {
      await target.stop();
    } catch (error) {
      this.logger.failed(`rollback:stop:${targetName}`);
    }
  }
}
