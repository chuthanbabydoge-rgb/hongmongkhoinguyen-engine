import { Agent } from "./Agent.js";

export class State {
  id: string;
  name: string;
  enabled: boolean;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.enabled = true;
  }

  onEnter(): void {
    // Override in subclass
  }

  onExit(): void {
    // Override in subclass
  }

  update(agent: Agent, deltaTime: number): void {
    // Override in subclass
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): State {
    const clone = new State(this.id, this.name);
    clone.enabled = this.enabled;
    return clone;
  }
}
