import { Scene } from "./Scene.js";
import { SceneNodeImpl } from "./SceneNode.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class SceneValidator {
  validateHierarchy(rootNode: SceneNodeImpl): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    const checkCircular = (node: SceneNodeImpl, visited: Set<string>, path: string[]): boolean => {
      if (visited.has(node.id)) {
        errors.push(`Circular dependency detected: ${path.join(" -> ")} -> ${node.id}`);
        return true;
      }
      visited.add(node.id);
      path.push(node.id);

      for (const child of node.children) {
        if (checkCircular(child, visited, path)) {
          return true;
        }
      }

      path.pop();
      visited.delete(node.id);
      return false;
    };

    checkCircular(rootNode, new Set(), []);

    return { valid: errors.length === 0, errors, warnings };
  }

  validateComponents(node: SceneNodeImpl): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    for (const component of node.components) {
      if (!component.id) {
        errors.push(`Component missing ID on node ${node.id}`);
      }
      if (!component.type) {
        errors.push(`Component missing type on node ${node.id}`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateTransform(node: SceneNodeImpl): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!node.transform) {
      errors.push(`Node ${node.id} missing transform`);
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateAssets(scene: Scene): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    return { valid: errors.length === 0, errors, warnings };
  }

  validateDependency(scene: Scene): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    return { valid: errors.length === 0, errors, warnings };
  }

  validatePrefab(scene: Scene): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    return { valid: errors.length === 0, errors, warnings };
  }

  validateScene(scene: Scene): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!scene.id) {
      errors.push("Scene ID is required");
    }

    if (!scene.name) {
      errors.push("Scene name is required");
    }

    if (!scene.rootNode) {
      errors.push("Scene root node is required");
    }

    const hierarchyResult = this.validateHierarchy(scene.rootNode);
    errors.push(...hierarchyResult.errors);
    warnings.push(...hierarchyResult.warnings);

    return { valid: errors.length === 0, errors, warnings };
  }
}
