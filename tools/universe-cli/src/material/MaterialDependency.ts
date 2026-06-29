export class MaterialDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(materialId: string, dependencyId: string): void {
    const deps = this.dependencies.get(materialId) ?? [];
    deps.push(dependencyId);
    this.dependencies.set(materialId, deps);
  }

  getDependencies(materialId: string): string[] {
    return this.dependencies.get(materialId) ?? [];
  }

  resolve(materialId: string): string[] {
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

    resolveRecursive(materialId);
    return resolved;
  }

  clear(): void {
    this.dependencies.clear();
  }
}
