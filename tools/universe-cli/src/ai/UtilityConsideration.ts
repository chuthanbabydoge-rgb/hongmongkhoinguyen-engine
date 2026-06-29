import { Agent } from "./Agent.js";
import { UtilityCurve } from "./UtilityCurve.js";

export type ConsiderationCallback = (agent: Agent) => number;

export class UtilityConsideration {
  id: string;
  name: string;
  curve: UtilityCurve;
  callback: ConsiderationCallback;
  enabled: boolean;

  constructor(id: string, name: string, callback: ConsiderationCallback, curve: UtilityCurve) {
    this.id = id;
    this.name = name;
    this.curve = curve;
    this.callback = callback;
    this.enabled = true;
  }

  evaluate(agent: Agent): number {
    if (!this.enabled) {
      return 0;
    }

    const value = this.callback(agent);
    return this.curve.evaluate(value);
  }

  setCurve(curve: UtilityCurve): void {
    this.curve = curve;
  }

  getCurve(): UtilityCurve {
    return this.curve;
  }

  setCallback(callback: ConsiderationCallback): void {
    this.callback = callback;
  }

  getCallback(): ConsiderationCallback {
    return this.callback;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): UtilityConsideration {
    const clone = new UtilityConsideration(this.id, this.name, this.callback, this.curve.clone());
    clone.enabled = this.enabled;
    return clone;
  }
}
