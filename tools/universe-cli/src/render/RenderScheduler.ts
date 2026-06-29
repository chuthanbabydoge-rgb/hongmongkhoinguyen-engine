export interface ScheduleDependency {
  passId: string;
  before: string[];
  after: string[];
  priority: number;
}

export class RenderScheduler {
  private dependencies = new Map<string, ScheduleDependency>();

  addDependency(dependency: ScheduleDependency): void {
    this.dependencies.set(dependency.passId, dependency);
  }

  removeDependency(passId: string): boolean {
    return this.dependencies.delete(passId);
  }

  schedule(passIds: string[]): string[] {
    const sorted = this.topologicalSort(passIds);
    return sorted;
  }

  private topologicalSort(passIds: string[]): string[] {
    const visited = new Set<string>();
    const result: string[] = [];

    const visit = (passId: string): void => {
      if (visited.has(passId)) return;
      visited.add(passId);

      const dep = this.dependencies.get(passId);
      if (dep) {
        for (const afterId of dep.after) {
          visit(afterId);
        }
      }

      result.push(passId);
    };

    for (const passId of passIds) {
      visit(passId);
    }

    return result;
  }

  getDependencies(passId: string): ScheduleDependency | undefined {
    return this.dependencies.get(passId);
  }

  clear(): void {
    this.dependencies.clear();
  }
}
