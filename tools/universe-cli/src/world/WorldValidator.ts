import { World } from "./World.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class WorldValidator {
  validateStreaming(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!world.settings.streamingEnabled) {
      warnings.push("Streaming is disabled");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validatePartition(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (world.regions.length === 0) {
      warnings.push("No regions defined");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateLOD(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    return { valid: errors.length === 0, errors, warnings };
  }

  validateTerrain(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    return { valid: errors.length === 0, errors, warnings };
  }

  validateNavigation(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    return { valid: errors.length === 0, errors, warnings };
  }

  validateDependency(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    for (const sceneId of world.scenes) {
      if (!sceneId) {
        errors.push("Invalid scene reference");
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateScene(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (world.scenes.length === 0) {
      warnings.push("No scenes in world");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateWorld(world: World): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!world.id) {
      errors.push("World ID is required");
    }

    if (!world.name) {
      errors.push("World name is required");
    }

    if (!world.displayName) {
      errors.push("World display name is required");
    }

    const streamingResult = this.validateStreaming(world);
    errors.push(...streamingResult.errors);
    warnings.push(...streamingResult.warnings);

    const partitionResult = this.validatePartition(world);
    errors.push(...partitionResult.errors);
    warnings.push(...partitionResult.warnings);

    const dependencyResult = this.validateDependency(world);
    errors.push(...dependencyResult.errors);
    warnings.push(...dependencyResult.warnings);

    const sceneResult = this.validateScene(world);
    errors.push(...sceneResult.errors);
    warnings.push(...sceneResult.warnings);

    return { valid: errors.length === 0, errors, warnings };
  }
}
