import { Entity } from "./Entity.js";

export class EntityDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(entityId: string, dependencyId: string): void {
    const deps = this.dependencies.get(entityId) ?? [];
    if (!deps.includes(dependencyId)) {
      deps.push(dependencyId);
      this.dependencies.set(entityId, deps);
    }
  }

  resolve(entityId: string): string[] {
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

    resolveRecursive(entityId);
    return resolved;
  }

  detectCircular(entityId: string): string[] {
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

    detect(entityId);
    return circular;
  }

  checkMissing(entityId: string, available: Set<string>): string[] {
    const deps = this.dependencies.get(entityId) ?? [];
    return deps.filter((dep) => !available.has(dep));
  }

  clear(): void {
    this.dependencies.clear();
  }
}
