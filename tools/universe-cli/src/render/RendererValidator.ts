import { Renderer } from "./Renderer.js";
import { RenderGraph } from "./RenderGraph.js";
import { RenderQueue } from "./RenderQueue.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class RendererValidator {
  validateRenderer(renderer: Renderer): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!renderer.id) {
      errors.push("Renderer ID is required");
    }

    if (!renderer.backend) {
      errors.push("Renderer backend is required");
    }

    if (!renderer.initialized) {
      warnings.push("Renderer is not initialized");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validate(renderer: Renderer): ValidationResult {
    return this.validateRenderer(renderer);
  }

  validateGraph(graph: RenderGraph): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (graph.hasCycles()) {
      errors.push("Graph contains cycles");
    }

    if (!graph.validate()) {
      errors.push("Graph validation failed");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateQueue(queue: RenderQueue): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (queue.count() === 0) {
      warnings.push("Queue is empty");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validatePassOrder(passIds: string[]): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (passIds.length === 0) {
      warnings.push("No passes to validate");
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  validateCurrent(): boolean {
    return true;
  }
}
