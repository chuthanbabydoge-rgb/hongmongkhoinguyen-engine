import { System } from "./System.js";

export class SystemDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(systemId: string, dependencyId: string): void {
    const deps = this.dependencies.get(systemId) ?? [];
    if (!deps.includes(dependencyId)) {
      deps.push(dependencyId);
      this.dependencies.set(systemId, deps);
    }
  }

  resolve(systemId: string): string[] {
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

    resolveRecursive(systemId);
    return resolved;
  }

  detectCircular(systemId: string): string[] {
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

    detect(systemId);
    return circular;
  }

  clear(): void {
    this.dependencies.clear();
  }
}
