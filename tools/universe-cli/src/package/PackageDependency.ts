import { PackageVersion } from "./PackageVersion.js";

export interface PackageDependency {
  name: string;
  version: string;
  range: string;
  resolved?: string;
}

export interface DependencyNode {
  name: string;
  version: string;
  dependencies: DependencyNode[];
}

export class PackageDependencyResolver {
  resolveDependencies(
    packageName: string,
    version: string,
    dependencies: Record<string, string>,
    installed: Map<string, string>
  ): DependencyNode {
    const node: DependencyNode = {
      name: packageName,
      version,
      dependencies: []
    };

    const visited = new Set<string>();
    this.resolveRecursive(packageName, version, dependencies, installed, node, visited);

    return node;
  }

  private resolveRecursive(
    packageName: string,
    version: string,
    dependencies: Record<string, string>,
    installed: Map<string, string>,
    node: DependencyNode,
    visited: Set<string>
  ): void {
    const key = `${packageName}@${version}`;
    if (visited.has(key)) {
      throw new Error(`Circular dependency detected: ${key}`);
    }
    visited.add(key);

    for (const [depName, depRange] of Object.entries(dependencies)) {
      const installedVersion = installed.get(depName);
      
      if (installedVersion && PackageVersion.satisfies(installedVersion, depRange)) {
        node.dependencies.push({
          name: depName,
          version: installedVersion,
          dependencies: []
        });
      } else {
        node.dependencies.push({
          name: depName,
          version: depRange,
          dependencies: []
        });
      }
    }
  }

  detectCircularDependencies(dependencies: Record<string, string>): string[] {
    const graph = new Map<string, string[]>();
    const circular: string[] = [];

    for (const [name, deps] of Object.entries(dependencies)) {
      graph.set(name, Object.keys(deps));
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

  validateDependencies(dependencies: Record<string, string>, installed: Map<string, string>): { valid: boolean; missing: string[] } {
    const missing: string[] = [];

    for (const [name, range] of Object.entries(dependencies)) {
      const installedVersion = installed.get(name);
      if (!installedVersion) {
        missing.push(name);
      } else if (!PackageVersion.satisfies(installedVersion, range)) {
        missing.push(`${name} (requires ${range}, installed ${installedVersion})`);
      }
    }

    return { valid: missing.length === 0, missing };
  }
}
