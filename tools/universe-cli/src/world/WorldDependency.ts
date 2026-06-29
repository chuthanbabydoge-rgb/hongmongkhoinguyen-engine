import { World } from "./World.js";

export class WorldDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(worldId: string, dependencyId: string): void {
    const deps = this.dependencies.get(worldId) ?? [];
    if (!deps.includes(dependencyId)) {
      deps.push(dependencyId);
      this.dependencies.set(worldId, deps);
    }
  }

  resolve(worldId: string): string[] {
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

    resolveRecursive(worldId);
    return resolved;
  }

  detectCircular(worldId: string): string[] {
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

    detect(worldId);
    return circular;
  }

  checkMissing(worldId: string, available: Set<string>): string[] {
    const deps = this.dependencies.get(worldId) ?? [];
    return deps.filter((dep) => !available.has(dep));
  }

  clear(): void {
    this.dependencies.clear();
  }
}
