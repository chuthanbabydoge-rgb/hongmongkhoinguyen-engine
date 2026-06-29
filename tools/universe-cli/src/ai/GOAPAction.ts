import { GOAPWorldState } from "./GOAPWorldState.js";

export type ActionCallback = () => void;

export class GOAPAction {
  id: string;
  name: string;
  cost: number;
  preconditions: Map<string, boolean>;
  effects: Map<string, boolean>;
  callback: ActionCallback;
  enabled: boolean;

  constructor(id: string, name: string, cost: number = 1, callback: ActionCallback = () => {}) {
    this.id = id;
    this.name = name;
    this.cost = cost;
    this.preconditions = new Map();
    this.effects = new Map();
    this.callback = callback;
    this.enabled = true;
  }

  addPrecondition(key: string, value: boolean): void {
    this.preconditions.set(key, value);
  }

  removePrecondition(key: string): void {
    this.preconditions.delete(key);
  }

  getPrecondition(key: string): boolean | undefined {
    return this.preconditions.get(key);
  }

  getPreconditions(): Map<string, boolean> {
    return new Map(this.preconditions);
  }

  addEffect(key: string, value: boolean): void {
    this.effects.set(key, value);
  }

  removeEffect(key: string): void {
    this.effects.delete(key);
  }

  getEffect(key: string): boolean | undefined {
    return this.effects.get(key);
  }

  getEffects(): Map<string, boolean> {
    return new Map(this.effects);
  }

  canExecute(worldState: GOAPWorldState): boolean {
    if (!this.enabled) {
      return false;
    }

    for (const [key, value] of this.preconditions) {
      const stateValue = worldState.get(key);
      if (stateValue !== value) {
        return false;
      }
    }

    return true;
  }

  apply(worldState: GOAPWorldState): GOAPWorldState {
    const newState = worldState.clone();

    for (const [key, value] of this.effects) {
      newState.set(key, value);
    }

    return newState;
  }

  execute(): void {
    if (this.enabled) {
      this.callback();
    }
  }

  setCost(cost: number): void {
    this.cost = Math.max(0, cost);
  }

  getCost(): number {
    return this.cost;
  }

  setCallback(callback: ActionCallback): void {
    this.callback = callback;
  }

  getCallback(): ActionCallback {
    return this.callback;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): GOAPAction {
    const clone = new GOAPAction(this.id, this.name, this.cost, this.callback);
    clone.preconditions = new Map(this.preconditions);
    clone.effects = new Map(this.effects);
    clone.enabled = this.enabled;
    return clone;
  }
}
