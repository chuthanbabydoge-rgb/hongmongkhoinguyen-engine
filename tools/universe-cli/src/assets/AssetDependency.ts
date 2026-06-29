export interface AssetDependencyNode {
  uuid: string;
  dependencies: string[];
  dependents: string[];
}

export class AssetDependencyGraph {
  private nodes = new Map<string, AssetDependencyNode>();

  addNode(uuid: string): void {
    if (!this.nodes.has(uuid)) {
      this.nodes.set(uuid, { uuid, dependencies: [], dependents: [] });
    }
  }

  addDependency(from: string, to: string): void {
    this.addNode(from);
    this.addNode(to);

    const fromNode = this.nodes.get(from)!;
    const toNode = this.nodes.get(to)!;

    if (!fromNode.dependencies.includes(to)) {
      fromNode.dependencies.push(to);
    }
    if (!toNode.dependents.includes(from)) {
      toNode.dependents.push(from);
    }
  }

  removeDependency(from: string, to: string): void {
    const fromNode = this.nodes.get(from);
    const toNode = this.nodes.get(to);

    if (fromNode) {
      fromNode.dependencies = fromNode.dependencies.filter((d) => d !== to);
    }
    if (toNode) {
      toNode.dependents = toNode.dependents.filter((d) => d !== from);
    }
  }

  getDependencies(uuid: string): string[] {
    return this.nodes.get(uuid)?.dependencies ?? [];
  }

  getDependents(uuid: string): string[] {
    return this.nodes.get(uuid)?.dependents ?? [];
  }

  detectCircular(): string[] {
    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    const circular: string[] = [];

    const detect = (node: string): boolean => {
      visited.add(node);
      recursionStack.add(node);

      const dependencies = this.getDependencies(node);
      for (const dep of dependencies) {
        if (!visited.has(dep)) {
          if (detect(dep)) {
            circular.push(`${node} -> ${dep}`);
            return true;
          }
        } else if (recursionStack.has(dep)) {
          circular.push(`${node} -> ${dep}`);
          return true;
        }
      }

      recursionStack.delete(node);
      return false;
    };

    for (const uuid of this.nodes.keys()) {
      if (!visited.has(uuid)) {
        detect(uuid);
      }
    }

    return circular;
  }

  detectMissing(availableAssets: Set<string>): string[] {
    const missing: string[] = [];

    for (const [uuid, node] of this.nodes.entries()) {
      for (const dep of node.dependencies) {
        if (!availableAssets.has(dep)) {
          missing.push(`${uuid} depends on missing ${dep}`);
        }
      }
    }

    return missing;
  }

  clear(): void {
    this.nodes.clear();
  }
}
