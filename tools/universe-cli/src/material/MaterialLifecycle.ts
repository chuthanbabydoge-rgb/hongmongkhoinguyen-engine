export type MaterialLifecycleState =
  | "Created"
  | "Imported"
  | "Validated"
  | "Loaded"
  | "Ready"
  | "Streaming"
  | "Unloaded"
  | "Disposed";

export class MaterialLifecycle {
  private state: MaterialLifecycleState = "Created";
  private history: MaterialLifecycleState[] = ["Created"];

  getState(): MaterialLifecycleState {
    return this.state;
  }

  setState(state: MaterialLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): MaterialLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: MaterialLifecycleState): boolean {
    const transitions: Record<MaterialLifecycleState, MaterialLifecycleState[]> = {
      Created: ["Imported", "Disposed"],
      Imported: ["Validated", "Disposed"],
      Validated: ["Loaded", "Disposed"],
      Loaded: ["Ready", "Streaming", "Disposed"],
      Ready: ["Streaming", "Unloaded", "Disposed"],
      Streaming: ["Ready", "Unloaded", "Disposed"],
      Unloaded: ["Disposed"],
      Disposed: []
    };
    return transitions[this.state].includes(to);
  }

  transition(to: MaterialLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
