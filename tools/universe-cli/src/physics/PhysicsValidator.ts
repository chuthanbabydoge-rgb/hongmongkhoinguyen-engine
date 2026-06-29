import { PhysicsManager } from "./PhysicsManager.js";
import { PhysicsWorld } from "./PhysicsWorld.js";
import { Rigidbody } from "./Rigidbody.js";
import { Collider } from "./Collider.js";
import { Constraint } from "./Constraint.js";
import { PhysicsMaterial } from "./PhysicsMaterial.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class PhysicsValidator {
  validateManager(manager: PhysicsManager): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!manager.isInitialized()) {
      errors.push("PhysicsManager is not initialized");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateWorld(world: PhysicsWorld): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!world.id) {
      errors.push("World has no ID");
    }

    if (world.getBodies().length === 0) {
      warnings.push("World has no bodies");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateRigidbody(body: Rigidbody): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!body.id) {
      errors.push("Rigidbody has no ID");
    }

    if (body.mass <= 0 && body.type === "dynamic") {
      errors.push("Dynamic Rigidbody must have positive mass");
    }

    if (body.mass < 0) {
      errors.push("Rigidbody mass cannot be negative");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateCollider(collider: Collider): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!collider.id) {
      errors.push("Collider has no ID");
    }

    if (collider.layer < 0 || collider.layer >= 32) {
      errors.push("Collider layer must be between 0 and 31");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateConstraint(constraint: Constraint): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!constraint.id) {
      errors.push("Constraint has no ID");
    }

    if (!constraint.bodyA) {
      errors.push("Constraint must have bodyA");
    }

    if (!constraint.bodyB) {
      errors.push("Constraint must have bodyB");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateMaterial(material: PhysicsMaterial): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!material.id) {
      errors.push("PhysicsMaterial has no ID");
    }

    if (material.staticFriction < 0 || material.staticFriction > 1) {
      warnings.push("Static friction should be between 0 and 1");
    }

    if (material.dynamicFriction < 0 || material.dynamicFriction > 1) {
      warnings.push("Dynamic friction should be between 0 and 1");
    }

    if (material.restitution < 0 || material.restitution > 1) {
      warnings.push("Restitution should be between 0 and 1");
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  validateCurrent(): ValidationResult {
    const manager = PhysicsManager.getInstance();
    return this.validateManager(manager);
  }
}
