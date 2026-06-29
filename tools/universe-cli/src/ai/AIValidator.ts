import { Agent } from "./Agent.js";
import { BehaviorTree } from "./BehaviorTree.js";
import { StateMachine } from "./StateMachine.js";
import { UtilityAI } from "./UtilityAI.js";
import { GOAPPlanner } from "./GOAPPlanner.js";

export class ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];

  constructor(valid: boolean = true) {
    this.valid = valid;
    this.errors = [];
    this.warnings = [];
  }

  addError(message: string): void {
    this.errors.push(message);
    this.valid = false;
  }

  addWarning(message: string): void {
    this.warnings.push(message);
  }

  getErrors(): string[] {
    return [...this.errors];
  }

  getWarnings(): string[] {
    return [...this.warnings];
  }

  isValid(): boolean {
    return this.valid;
  }
}

export class AIValidator {
  enabled: boolean;

  constructor() {
    this.enabled = true;
  }

  validateAgent(agent: Agent): ValidationResult {
    const result = new ValidationResult();

    if (!agent.id) {
      result.addError("Agent ID is required");
    }

    if (!agent.name) {
      result.addError("Agent name is required");
    }

    if (!agent.brain) {
      result.addWarning("Agent has no brain");
    }

    if (!agent.blackboard) {
      result.addWarning("Agent has no blackboard");
    }

    return result;
  }

  validateBehaviorTree(tree: BehaviorTree): ValidationResult {
    const result = new ValidationResult();

    if (!tree.id) {
      result.addError("BehaviorTree ID is required");
    }

    if (!tree.name) {
      result.addError("BehaviorTree name is required");
    }

    if (!tree.root) {
      result.addError("BehaviorTree has no root node");
    }

    return result;
  }

  validateStateMachine(machine: StateMachine): ValidationResult {
    const result = new ValidationResult();

    if (!machine.id) {
      result.addError("StateMachine ID is required");
    }

    if (!machine.name) {
      result.addError("StateMachine name is required");
    }

    if (machine.states.size === 0) {
      result.addError("StateMachine has no states");
    }

    if (!machine.currentState && machine.states.size > 0) {
      result.addWarning("StateMachine has no current state");
    }

    return result;
  }

  validateUtilityAI(utilityAI: UtilityAI): ValidationResult {
    const result = new ValidationResult();

    if (utilityAI.actions.length === 0) {
      result.addWarning("UtilityAI has no actions");
    }

    return result;
  }

  validateGOAPPlanner(planner: GOAPPlanner): ValidationResult {
    const result = new ValidationResult();

    if (planner.actions.length === 0) {
      result.addWarning("GOAPPlanner has no actions");
    }

    if (planner.goals.length === 0) {
      result.addWarning("GOAPPlanner has no goals");
    }

    return result;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): AIValidator {
    const clone = new AIValidator();
    clone.enabled = this.enabled;
    return clone;
  }
}
