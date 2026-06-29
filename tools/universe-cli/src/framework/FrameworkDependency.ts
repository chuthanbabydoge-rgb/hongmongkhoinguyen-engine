export class FrameworkDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(frameworkId: string, dependencyId: string): void {
    const deps = this.dependencies.get(frameworkId) ?? [];
    if (!deps.includes(dependencyId)) {
      deps.push(dependencyId);
      this.dependencies.set(frameworkId, deps);
    }
  }

  resolve(frameworkId: string): string[] {
    const resolved: string[] = [];
    const visited = new Set<string>();

    const resolveRecursive = (id: string): void => {
      if (visited.has(id)) {
        return;
      }
      visited.add(id);
      const deps = this.dependencies.get(id) ?? [];
      for (const dep of deps) {
        resolveRecursive(dep);
        if (!resolved.includes(dep)) {
          resolved.push(dep);
        }
      }
    };

    resolveRecursive(frameworkId);
    return resolved;
  }

  detectCircular(frameworkId: string): string[] {
    const circular: string[] = [];
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const detect = (id: string): boolean => {
      visited.add(id);
      recursionStack.add(id);

      const deps = this.dependencies.get(id) ?? [];
      for (const dep of deps) {
        if (!visited.has(dep)) {
          if (detect(dep)) {
            circular.push(`${id} -> ${dep}`);
            return true;
          }
        } else if (recursionStack.has(dep)) {
          circular.push(`${id} -> ${dep}`);
          return true;
        }
      }

      recursionStack.delete(id);
      return false;
    };

    detect(frameworkId);
    return circular;
  }

  detectMissing(frameworkId: string, availableFrameworks: Set<string>): string[] {
    const missing: string[] = [];
    const deps = this.resolve(frameworkId);

    for (const dep of deps) {
      if (!availableFrameworks.has(dep)) {
        missing.push(`${frameworkId} depends on missing ${dep}`);
      }
    }

    return missing;
  }

  clear(): void {
    this.dependencies.clear();
  }
}
