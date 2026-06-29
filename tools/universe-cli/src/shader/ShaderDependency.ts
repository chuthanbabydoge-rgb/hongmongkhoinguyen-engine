export class ShaderDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(shaderId: string, dependencyId: string): void {
    const deps = this.dependencies.get(shaderId) ?? [];
    deps.push(dependencyId);
    this.dependencies.set(shaderId, deps);
  }

  getDependencies(shaderId: string): string[] {
    return this.dependencies.get(shaderId) ?? [];
  }

  resolve(shaderId: string): string[] {
    const resolved: string[] = [];
    const visited = new Set<string>();

    const resolveRecursive = (id: string): void => {
      if (visited.has(id)) return;
      visited.add(id);

      const deps = this.dependencies.get(id) ?? [];
      for (const dep of deps) {
        resolveRecursive(dep);
        resolved.push(dep);
      }
    };

    resolveRecursive(shaderId);
    return resolved;
  }

  clear(): void {
    this.dependencies.clear();
  }
}
