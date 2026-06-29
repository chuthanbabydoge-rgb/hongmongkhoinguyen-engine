import { Framework } from "./Framework.js";
import { FrameworkRegistry } from "./FrameworkRegistry.js";
import { ModuleRegistry } from "../modules/ModuleRegistry.js";

export interface DependencyNode {
  id: string;
  type: "framework" | "module";
  dependencies: string[];
  dependents: string[];
}

export class FrameworkDependencyResolver {
  constructor(
    private readonly frameworkRegistry: FrameworkRegistry,
    private readonly moduleRegistry: ModuleRegistry
  ) {}

  resolve(frameworkId: string): string[] {
    const framework = this.frameworkRegistry.find(frameworkId);
    if (!framework) {
      throw new Error(`Framework not found: ${frameworkId}`);
    }

    const resolved = new Set<string>();
    const visited = new Set<string>();
    const stack: string[] = [];

    const resolveDependencies = (currentId: string, type: "framework" | "module") => {
      if (stack.includes(currentId)) {
        throw new Error(`Dependency cycle detected: ${stack.join(" -> ")} -> ${currentId}`);
      }
      if (visited.has(currentId)) {
        return;
      }

      visited.add(currentId);
      stack.push(currentId);

      if (type === "framework") {
        const currentFramework = this.frameworkRegistry.find(currentId);
        if (!currentFramework) {
          throw new Error(`Framework not found: ${currentId}`);
        }

        for (const depId of currentFramework.dependencies) {
          resolveDependencies(depId, "framework");
        }

        for (const moduleId of currentFramework.modules) {
          const module = this.moduleRegistry.find(moduleId);
          if (module) {
            resolveDependencies(moduleId, "module");
          }
        }
      } else {
        const currentModule = this.moduleRegistry.find(currentId);
        if (!currentModule) {
          throw new Error(`Module not found: ${currentId}`);
        }

        for (const depId of currentModule.dependencies) {
          resolveDependencies(depId, "module");
        }
      }

      resolved.add(currentId);
      stack.pop();
    };

    resolveDependencies(frameworkId, "framework");
    return Array.from(resolved);
  }

  resolveAll(frameworkIds: string[]): string[] {
    const allDependencies = new Set<string>();
    for (const frameworkId of frameworkIds) {
      const deps = this.resolve(frameworkId);
      deps.forEach((dep) => allDependencies.add(dep));
    }
    return Array.from(allDependencies);
  }

  buildDependencyGraph(frameworkId: string): DependencyNode[] {
    const framework = this.frameworkRegistry.find(frameworkId);
    if (!framework) {
      throw new Error(`Framework not found: ${frameworkId}`);
    }

    const nodes = new Map<string, DependencyNode>();
    const visited = new Set<string>();

    const buildNode = (id: string, type: "framework" | "module"): DependencyNode => {
      if (nodes.has(id)) {
        return nodes.get(id)!;
      }

      const node: DependencyNode = {
        id,
        type,
        dependencies: [],
        dependents: []
      };
      nodes.set(id, node);

      if (type === "framework") {
        const currentFramework = this.frameworkRegistry.find(id);
        if (currentFramework) {
          node.dependencies = [...currentFramework.dependencies, ...currentFramework.modules];
          for (const depId of node.dependencies) {
            if (!visited.has(depId)) {
              visited.add(depId);
              const depType = currentFramework.dependencies.includes(depId) ? "framework" : "module";
              const depNode = buildNode(depId, depType);
              depNode.dependents.push(id);
            }
          }
        }
      } else {
        const currentModule = this.moduleRegistry.find(id);
        if (currentModule) {
          node.dependencies = currentModule.dependencies;
          for (const depId of node.dependencies) {
            if (!visited.has(depId)) {
              visited.add(depId);
              const depNode = buildNode(depId, "module");
              depNode.dependents.push(id);
            }
          }
        }
      }

      return node;
    };

    buildNode(frameworkId, "framework");
    return Array.from(nodes.values());
  }

  validateDependencies(frameworkId: string): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    const framework = this.frameworkRegistry.find(frameworkId);

    if (!framework) {
      return { valid: false, errors: [`Framework not found: ${frameworkId}`] };
    }

    for (const depId of framework.dependencies) {
      if (!this.frameworkRegistry.has(depId)) {
        errors.push(`Framework dependency not found: ${depId}`);
      }
    }

    for (const moduleId of framework.modules) {
      if (!this.moduleRegistry.has(moduleId)) {
        errors.push(`Module not found: ${moduleId}`);
      }
    }

    try {
      this.resolve(frameworkId);
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }

    return {
      valid: errors.length === 0,
      errors
    };
  }
}
