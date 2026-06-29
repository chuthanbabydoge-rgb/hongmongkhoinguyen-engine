import { GOAPWorldState } from "./GOAPWorldState.js";

export class GOAPGoal {
  id: string;
  name: string;
  priority: number;
  targetState: GOAPWorldState;
  enabled: boolean;

  constructor(id: string, name: string, priority: number = 1) {
    this.id = id;
    this.name = name;
    this.priority = priority;
    this.targetState = new GOAPWorldState();
    this.enabled = true;
  }

  setTargetState(state: GOAPWorldState): void {
    this.targetState = state;
  }

  getTargetState(): GOAPWorldState {
    return this.targetState;
  }

  isRelevant(worldState: GOAPWorldState): boolean {
    return !this.isSatisfied(worldState);
  }

  isSatisfied(worldState: GOAPWorldState): boolean {
    return true;
  }

  setPriority(priority: number): void {
    this.priority = Math.max(0, priority);
  }

  getPriority(): number {
    return this.priority;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): GOAPGoal {
    const clone = new GOAPGoal(this.id, this.name, this.priority);
    clone.targetState = this.targetState.clone();
    clone.enabled = this.enabled;
    return clone;
  }
}
