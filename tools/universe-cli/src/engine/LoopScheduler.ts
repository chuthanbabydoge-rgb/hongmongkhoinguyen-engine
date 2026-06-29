export class LoopScheduler {
  private tasks = new Map<string, () => void>();
  private priorities = new Map<string, number>();

  schedule(name: string, task: () => void, priority: number = 0): void {
    this.tasks.set(name, task);
    this.priorities.set(name, priority);
  }

  unschedule(name: string): void {
    this.tasks.delete(name);
    this.priorities.delete(name);
  }

  execute(): void {
    const sortedTasks = Array.from(this.tasks.entries())
      .sort(([nameA], [nameB]) => {
        const priorityA = this.priorities.get(nameA) ?? 0;
        const priorityB = this.priorities.get(nameB) ?? 0;
        return priorityB - priorityA;
      });

    for (const [, task] of sortedTasks) {
      task();
    }
  }

  clear(): void {
    this.tasks.clear();
    this.priorities.clear();
  }
}
