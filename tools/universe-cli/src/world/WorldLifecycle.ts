export type WorldLifecycleState =
  | "Created"
  | "Loaded"
  | "Validated"
  | "Opened"
  | "Running"
  | "Paused"
  | "Streaming"
  | "Saved"
  | "Closed"
  | "Disposed";

export class WorldLifecycleManager {
  private state: WorldLifecycleState = "Created";
  private history: WorldLifecycleState[] = ["Created"];

  getState(): WorldLifecycleState {
    return this.state;
  }

  setState(state: WorldLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): WorldLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: WorldLifecycleState): boolean {
    const transitions: Record<WorldLifecycleState, WorldLifecycleState[]> = {
      Created: ["Loaded", "Disposed"],
      Loaded: ["Validated", "Disposed"],
      Validated: ["Opened", "Disposed"],
      Opened: ["Running", "Closed", "Disposed"],
      Running: ["Paused", "Streaming", "Closed", "Disposed"],
      Paused: ["Running", "Closed", "Disposed"],
      Streaming: ["Running", "Closed", "Disposed"],
      Saved: ["Opened", "Closed", "Disposed"],
      Closed: ["Disposed"],
      Disposed: []
    };

    return transitions[this.state].includes(to);
  }

  transition(to: WorldLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
