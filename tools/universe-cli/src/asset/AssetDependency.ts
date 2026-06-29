import { Asset } from "./Asset.js";

export class AssetDependencyResolver {
  private dependencies = new Map<string, string[]>();

  addDependency(assetId: string, dependencyId: string): void {
    const deps = this.dependencies.get(assetId) ?? [];
    if (!deps.includes(dependencyId)) {
      deps.push(dependencyId);
      this.dependencies.set(assetId, deps);
    }
  }

  resolve(assetId: string): string[] {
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

    resolveRecursive(assetId);
    return resolved;
  }

  detectCircular(assetId: string): string[] {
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

    detect(assetId);
    return circular;
  }

  clear(): void {
    this.dependencies.clear();
  }
}
