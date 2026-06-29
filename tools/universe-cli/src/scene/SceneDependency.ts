import { Scene } from "./Scene.js";

export class SceneDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(sceneId: string, dependencyId: string): void {
    const deps = this.dependencies.get(sceneId) ?? [];
    if (!deps.includes(dependencyId)) {
      deps.push(dependencyId);
      this.dependencies.set(sceneId, deps);
    }
  }

  resolve(sceneId: string): string[] {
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

    resolveRecursive(sceneId);
    return resolved;
  }

  detectCircular(sceneId: string): string[] {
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

    detect(sceneId);
    return circular;
  }

  checkMissing(sceneId: string, available: Set<string>): string[] {
    const deps = this.dependencies.get(sceneId) ?? [];
    return deps.filter((dep) => !available.has(dep));
  }

  clear(): void {
    this.dependencies.clear();
  }
}
