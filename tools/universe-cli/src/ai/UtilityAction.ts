import { Agent } from "./Agent.js";
import { UtilityConsideration } from "./UtilityConsideration.js";

export type ActionCallback = (agent: Agent) => void;

export class UtilityAction {
  id: string;
  name: string;
  considerations: UtilityConsideration[];
  callback: ActionCallback;
  enabled: boolean;

  constructor(id: string, name: string, callback: ActionCallback) {
    this.id = id;
    this.name = name;
    this.considerations = [];
    this.callback = callback;
    this.enabled = true;
  }

  addConsideration(consideration: UtilityConsideration): void {
    this.considerations.push(consideration);
  }

  removeConsideration(consideration: UtilityConsideration): void {
    const index = this.considerations.indexOf(consideration);
    if (index > -1) {
      this.considerations.splice(index, 1);
    }
  }

  getConsiderations(): UtilityConsideration[] {
    return [...this.considerations];
  }

  calculateScore(agent: Agent): number {
    if (!this.enabled || this.considerations.length === 0) {
      return 0;
    }

    let totalScore = 1;
    for (const consideration of this.considerations) {
      totalScore *= consideration.evaluate(agent);
    }
    return totalScore;
  }

  execute(agent: Agent): void {
    if (this.enabled) {
      this.callback(agent);
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): UtilityAction {
    const clone = new UtilityAction(this.id, this.name, this.callback);
    clone.considerations = this.considerations.map(c => c.clone());
    clone.enabled = this.enabled;
    return clone;
  }
}
