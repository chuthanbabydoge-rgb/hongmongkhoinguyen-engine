import { Entity } from "./Entity.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class EntityValidator {
  validateHierarchy(entity: Entity): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    const checkCircular = (e: Entity, visited: Set<string>, path: string[]): boolean => {
      if (visited.has(e.id)) {
        errors.push(`Circular dependency detected: ${path.join(" -> ")} -> ${e.id}`);
        return true;
      }
      visited.add(e.id);
      path.push(e.id);

      for (const child of e.children) {
        if (checkCircular(child, visited, path)) {
          return true;
        }
      }

      path.pop();
      visited.delete(e.id);
      return false;
    };

    checkCircular(entity, new Set(), []);

    return { valid: errors.length === 0, errors, warnings };
  }

  validateComponents(entity: Entity): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    for (const component of entity.components) {
      if (!component.id) {
        errors.push(`Component missing ID on entity ${entity.id}`);
      }
      if (!component.type) {
        errors.push(`Component missing type on entity ${entity.id}`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateTransform(entity: Entity): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!entity.transform) {
      errors.push(`Entity ${entity.id} missing transform`);
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateTags(entity: Entity): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!entity.tags || entity.tags.length === 0) {
      warnings.push(`Entity ${entity.id} has no tags`);
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateEntity(entity: Entity): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!entity.id) {
      errors.push("Entity ID is required");
    }

    if (!entity.uuid) {
      errors.push("Entity UUID is required");
    }

    if (!entity.name) {
      errors.push("Entity name is required");
    }

    if (!entity.displayName) {
      errors.push("Entity display name is required");
    }

    const hierarchyResult = this.validateHierarchy(entity);
    errors.push(...hierarchyResult.errors);
    warnings.push(...hierarchyResult.warnings);

    const componentsResult = this.validateComponents(entity);
    errors.push(...componentsResult.errors);
    warnings.push(...componentsResult.warnings);

    const transformResult = this.validateTransform(entity);
    errors.push(...transformResult.errors);
    warnings.push(...transformResult.warnings);

    const tagsResult = this.validateTags(entity);
    errors.push(...tagsResult.errors);
    warnings.push(...tagsResult.warnings);

    return { valid: errors.length === 0, errors, warnings };
  }
}
