export type RendererLifecycleState =
  | "Created"
  | "Initialized"
  | "Running"
  | "Paused"
  | "Stopped"
  | "Disposed"
  | "Validated";

export class RendererLifecycle {
  private state: RendererLifecycleState = "Created";
  private history: RendererLifecycleState[] = ["Created"];

  getState(): RendererLifecycleState {
    return this.state;
  }

  setState(state: RendererLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): RendererLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: RendererLifecycleState): boolean {
    const transitions: Record<RendererLifecycleState, RendererLifecycleState[]> = {
      Created: ["Initialized", "Disposed"],
      Initialized: ["Running", "Paused", "Disposed"],
      Running: ["Paused", "Stopped", "Disposed"],
      Paused: ["Running", "Stopped", "Disposed"],
      Stopped: ["Running", "Disposed"],
      Disposed: [],
      Validated: ["Running", "Paused", "Stopped", "Disposed"]
    };

    return transitions[this.state].includes(to);
  }

  transition(to: RendererLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
