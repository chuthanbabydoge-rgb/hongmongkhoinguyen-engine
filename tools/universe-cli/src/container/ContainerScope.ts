export type ContainerScope = "application" | "workspace" | "runtime" | "project";

export class ContainerScopeManager {
  private readonly scopedInstances = new Map<string, Map<string, unknown>>();

  get(scope: ContainerScope, key: string): unknown | undefined {
    return this.scopedInstances.get(scope)?.get(key);
  }

  set(scope: ContainerScope, key: string, value: unknown): void {
    const scopeMap = this.scopedInstances.get(scope) ?? new Map<string, unknown>();
    scopeMap.set(key, value);
    this.scopedInstances.set(scope, scopeMap);
  }

  clear(scope?: ContainerScope): void {
    if (scope) {
      this.scopedInstances.delete(scope);
      return;
    }
    this.scopedInstances.clear();
  }
}
