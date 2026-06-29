import { Agent } from "./Agent.js";
import { UtilityAction } from "./UtilityAction.js";

export class UtilityAI {
  actions: UtilityAction[];
  enabled: boolean;

  constructor() {
    this.actions = [];
    this.enabled = true;
  }

  addAction(action: UtilityAction): void {
    this.actions.push(action);
  }

  removeAction(action: UtilityAction): void {
    const index = this.actions.indexOf(action);
    if (index > -1) {
      this.actions.splice(index, 1);
    }
  }

  getActions(): UtilityAction[] {
    return [...this.actions];
  }

  evaluate(agent: Agent): UtilityAction | null {
    if (!this.enabled) {
      return null;
    }

    let bestAction: UtilityAction | null = null;
    let bestScore = -Infinity;

    for (const action of this.actions) {
      const score = action.calculateScore(agent);
      if (score > bestScore) {
        bestScore = score;
        bestAction = action;
      }
    }

    return bestAction;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): UtilityAI {
    const clone = new UtilityAI();
    clone.actions = this.actions.map(a => a.clone());
    clone.enabled = this.enabled;
    return clone;
  }
}
