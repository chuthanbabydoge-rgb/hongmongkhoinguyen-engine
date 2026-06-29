import { Agent } from "./Agent.js";

export type TransitionCondition = (agent: Agent) => boolean;

export class Transition {
  id: string;
  name: string;
  fromState: string;
  toState: string;
  condition: TransitionCondition;
  enabled: boolean;

  constructor(id: string, name: string, fromState: string, toState: string, condition: TransitionCondition) {
    this.id = id;
    this.name = name;
    this.fromState = fromState;
    this.toState = toState;
    this.condition = condition;
    this.enabled = true;
  }

  shouldTrigger(agent: Agent): boolean {
    return this.enabled && this.condition(agent);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setCondition(condition: TransitionCondition): void {
    this.condition = condition;
  }

  getCondition(): TransitionCondition {
    return this.condition;
  }

  clone(): Transition {
    const clone = new Transition(this.id, this.name, this.fromState, this.toState, this.condition);
    clone.enabled = this.enabled;
    return clone;
  }
}
