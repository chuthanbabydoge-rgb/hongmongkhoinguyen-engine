import { RuntimeTask } from "./RuntimeTask.js";

export class RuntimeRegistry {
  private readonly tasks = new Map<string, RuntimeTask>();

  register(task: RuntimeTask): void {
    if (this.tasks.has(task.id)) {
      throw new Error(`Duplicate runtime task: ${task.id}`);
    }
    this.tasks.set(task.id, task);
  }

  unregister(taskId: string): void {
    this.tasks.delete(taskId);
  }

  find(taskId: string): RuntimeTask | undefined {
    return this.tasks.get(taskId);
  }

  list(): RuntimeTask[] {
    return Array.from(this.tasks.values()).sort((left, right) => left.priority - right.priority);
  }
}
