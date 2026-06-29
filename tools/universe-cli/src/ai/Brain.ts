import { Agent } from "./Agent.js";
import { BehaviorTree } from "./BehaviorTree.js";
import { StateMachine } from "./StateMachine.js";

export enum BrainType {
  BehaviorTree = "behavior_tree",
  StateMachine = "state_machine",
  UtilityAI = "utility_ai",
  GOAP = "goap",
  Hybrid = "hybrid"
}

export class Brain {
  owner: Agent;
  type: BrainType;
  behaviorTree: BehaviorTree | null;
  stateMachine: StateMachine | null;
  utilityAI: any | null;
  goapPlanner: any | null;
  enabled: boolean;

  constructor(owner: Agent) {
    this.owner = owner;
    this.type = BrainType.BehaviorTree;
    this.behaviorTree = null;
    this.stateMachine = null;
    this.utilityAI = null;
    this.goapPlanner = null;
    this.enabled = true;
  }

  setType(type: BrainType): void {
    this.type = type;
  }

  getType(): BrainType {
    return this.type;
  }

  setBehaviorTree(tree: BehaviorTree): void {
    this.behaviorTree = tree;
    this.type = BrainType.BehaviorTree;
  }

  getBehaviorTree(): BehaviorTree | null {
    return this.behaviorTree;
  }

  setStateMachine(machine: StateMachine): void {
    this.stateMachine = machine;
    this.type = BrainType.StateMachine;
  }

  getStateMachine(): StateMachine | null {
    return this.stateMachine;
  }

  setUtilityAI(utilityAI: any): void {
    this.utilityAI = utilityAI;
    this.type = BrainType.UtilityAI;
  }

  getUtilityAI(): any | null {
    return this.utilityAI;
  }

  setGOAPPlanner(planner: any): void {
    this.goapPlanner = planner;
    this.type = BrainType.GOAP;
  }

  getGOAPPlanner(): any | null {
    return this.goapPlanner;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  think(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    switch (this.type) {
      case BrainType.BehaviorTree:
        if (this.behaviorTree) {
          this.behaviorTree.tick(this.owner, deltaTime);
        }
        break;
      case BrainType.StateMachine:
        if (this.stateMachine) {
          this.stateMachine.update(this.owner, deltaTime);
        }
        break;
      case BrainType.UtilityAI:
        if (this.utilityAI) {
          this.utilityAI.evaluate(this.owner);
        }
        break;
      case BrainType.GOAP:
        if (this.goapPlanner) {
          this.goapPlanner.plan(this.owner);
        }
        break;
      case BrainType.Hybrid:
        this.thinkHybrid(deltaTime);
        break;
    }
  }

  private thinkHybrid(deltaTime: number): void {
    if (this.behaviorTree) {
      this.behaviorTree.tick(this.owner, deltaTime);
    }
    if (this.stateMachine) {
      this.stateMachine.update(this.owner, deltaTime);
    }
    if (this.utilityAI) {
      this.utilityAI.evaluate(this.owner);
    }
  }

  clone(): Brain {
    const clone = new Brain(this.owner);
    clone.type = this.type;
    clone.behaviorTree = this.behaviorTree ? this.behaviorTree.clone() : null;
    clone.stateMachine = this.stateMachine ? this.stateMachine.clone() : null;
    clone.utilityAI = this.utilityAI;
    clone.goapPlanner = this.goapPlanner;
    clone.enabled = this.enabled;
    return clone;
  }
}
