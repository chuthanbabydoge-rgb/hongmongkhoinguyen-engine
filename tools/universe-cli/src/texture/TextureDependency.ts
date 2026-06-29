export class TextureDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(textureId: string, dependencyId: string): void {
    const deps = this.dependencies.get(textureId) ?? [];
    deps.push(dependencyId);
    this.dependencies.set(textureId, deps);
  }

  getDependencies(textureId: string): string[] {
    return this.dependencies.get(textureId) ?? [];
  }

  resolve(textureId: string): string[] {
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

    resolveRecursive(textureId);
    return resolved;
  }

  clear(): void {
    this.dependencies.clear();
  }
}
