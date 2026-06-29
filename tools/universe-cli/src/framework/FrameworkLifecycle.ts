import { FrameworkState } from "./Framework.js";

export class FrameworkLifecycleManager {
  private states = new Map<string, FrameworkState>();
  private history = new Map<string, FrameworkState[]>();

  transition(frameworkId: string, from: FrameworkState, to: FrameworkState): boolean {
    const currentState = this.states.get(frameworkId);
    if (currentState !== from) {
      return false;
    }

    const validTransitions: Record<FrameworkState, FrameworkState[]> = {
      created: ["loaded"],
      loaded: ["validated"],
      validated: ["installed"],
      installed: ["initialized"],
      initialized: ["running"],
      running: ["stopped"],
      stopped: ["disposed"],
      disposed: []
    };

    if (!validTransitions[from].includes(to)) {
      return false;
    }

    this.states.set(frameworkId, to);
    const history = this.history.get(frameworkId) ?? [];
    history.push(to);
    this.history.set(frameworkId, history);
    return true;
  }

  getState(frameworkId: string): FrameworkState | undefined {
    return this.states.get(frameworkId);
  }

  setState(frameworkId: string, state: FrameworkState): void {
    this.states.set(frameworkId, state);
  }

  getHistory(frameworkId: string): FrameworkState[] {
    return this.history.get(frameworkId) ?? [];
  }

  clear(frameworkId: string): void {
    this.states.delete(frameworkId);
    this.history.delete(frameworkId);
  }

  clearAll(): void {
    this.states.clear();
    this.history.clear();
  }
}
