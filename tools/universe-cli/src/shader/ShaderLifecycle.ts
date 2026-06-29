export type ShaderLifecycleState =
  | "Created"
  | "Loaded"
  | "Preprocessed"
  | "Compiled"
  | "Validated"
  | "Reflected"
  | "Cached"
  | "Ready"
  | "Disposed";

export class ShaderLifecycle {
  private state: ShaderLifecycleState = "Created";
  private history: ShaderLifecycleState[] = ["Created"];

  getState(): ShaderLifecycleState {
    return this.state;
  }

  setState(state: ShaderLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): ShaderLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: ShaderLifecycleState): boolean {
    const transitions: Record<ShaderLifecycleState, ShaderLifecycleState[]> = {
      Created: ["Loaded", "Disposed"],
      Loaded: ["Preprocessed", "Disposed"],
      Preprocessed: ["Compiled", "Disposed"],
      Compiled: ["Validated", "Disposed"],
      Validated: ["Reflected", "Disposed"],
      Reflected: ["Cached", "Disposed"],
      Cached: ["Ready", "Disposed"],
      Ready: ["Disposed"],
      Disposed: []
    };
    return transitions[this.state].includes(to);
  }

  transition(to: ShaderLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
