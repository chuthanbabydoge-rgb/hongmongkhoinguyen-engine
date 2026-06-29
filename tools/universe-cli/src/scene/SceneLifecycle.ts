export type SceneLifecycleState =
  | "Created"
  | "Loaded"
  | "Validated"
  | "Opened"
  | "Running"
  | "Paused"
  | "Stopped"
  | "Saved"
  | "Closed"
  | "Disposed";

export class SceneLifecycleManager {
  private state: SceneLifecycleState = "Created";
  private history: SceneLifecycleState[] = ["Created"];

  getState(): SceneLifecycleState {
    return this.state;
  }

  setState(state: SceneLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): SceneLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: SceneLifecycleState): boolean {
    const transitions: Record<SceneLifecycleState, SceneLifecycleState[]> = {
      Created: ["Loaded", "Disposed"],
      Loaded: ["Validated", "Disposed"],
      Validated: ["Opened", "Disposed"],
      Opened: ["Running", "Closed", "Disposed"],
      Running: ["Paused", "Stopped", "Closed", "Disposed"],
      Paused: ["Running", "Stopped", "Closed", "Disposed"],
      Stopped: ["Opened", "Closed", "Disposed"],
      Saved: ["Opened", "Closed", "Disposed"],
      Closed: ["Disposed"],
      Disposed: []
    };

    return transitions[this.state].includes(to);
  }

  transition(to: SceneLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
