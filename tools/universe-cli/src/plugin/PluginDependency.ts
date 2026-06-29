import { PackageVersion } from "../package/PackageVersion.js";

export interface PluginDependency {
  name: string;
  version: string;
  type: "plugin" | "package";
}

export class PluginDependencyResolver {
  resolve(dependencies: Record<string, string>, installedPlugins: Map<string, string>): { valid: boolean; missing: string[] } {
    const missing: string[] = [];

    for (const [name, version] of Object.entries(dependencies)) {
      const installedVersion = installedPlugins.get(name);
      if (!installedVersion) {
        missing.push(name);
      } else if (!PackageVersion.satisfies(installedVersion, version)) {
        missing.push(`${name} (requires ${version}, installed ${installedVersion})`);
      }
    }

    return { valid: missing.length === 0, missing };
  }

  detectCircular(dependencies: Record<string, string>): string[] {
    const graph = new Map<string, string[]>();
    const circular: string[] = [];

    for (const [name] of Object.entries(dependencies)) {
      graph.set(name, []);
    }

    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const detect = (node: string): boolean => {
      visited.add(node);
      recursionStack.add(node);

      const neighbors = graph.get(node) ?? [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          if (detect(neighbor)) {
            circular.push(`${node} -> ${neighbor}`);
            return true;
          }
        } else if (recursionStack.has(neighbor)) {
          circular.push(`${node} -> ${neighbor}`);
          return true;
        }
      }

      recursionStack.delete(node);
      return false;
    };

    for (const node of graph.keys()) {
      if (!visited.has(node)) {
        detect(node);
      }
    }

    return circular;
  }
}
