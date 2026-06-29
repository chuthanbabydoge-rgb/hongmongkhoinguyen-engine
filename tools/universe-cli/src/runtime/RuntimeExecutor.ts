import { RuntimeRegistry } from "./RuntimeRegistry.js";
import { RuntimeTask, RuntimeContext } from "./RuntimeTask.js";

export class RuntimeExecutor {
  private readonly queueItems: RuntimeTask[] = [];

  constructor(private readonly registry: RuntimeRegistry) {}

  queue(task: RuntimeTask): void {
    this.queueItems.push(task);
  }

  async execute(taskId: string, context: RuntimeContext): Promise<void> {
    const task = this.registry.find(taskId);
    if (!task) {
      throw new Error(`Runtime task not found: ${taskId}`);
    }
    return this.executeTask(task, context);
  }

  async executeAll(context?: RuntimeContext): Promise<void> {
    const tasks = this.queueItems.splice(0);
    for (const task of tasks) {
      const runtimeContext = context ?? {
        workspaceRoot: process.cwd(),
        modules: [],
        plugins: [],
        environment: {},
        configuration: {},
        apps: [],
        services: [],
        packages: []
      };
      await this.executeTask(task, runtimeContext);
    }
  }

  cancel(): void {
    this.queueItems.splice(0);
  }

  private async executeTask(task: RuntimeTask, context: RuntimeContext): Promise<void> {
    const valid = await task.validate(context);
    if (!valid) {
      throw new Error(`Runtime task validation failed: ${task.id}`);
    }

    const startedAt = Date.now();
    console.log(`[runtime] START ${task.id}`);
    try {
      await task.execute(context);
      const elapsed = Date.now() - startedAt;
      console.log(`[runtime] SUCCESS ${task.id} (${elapsed}ms)`);
    } catch (error) {
      const elapsed = Date.now() - startedAt;
      console.log(`[runtime] FAILED ${task.id} (${elapsed}ms)`);
      await task.rollback(context);
      throw error;
    }
  }
}
