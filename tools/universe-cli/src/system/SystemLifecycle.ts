export type SystemLifecycleState =
  | "Created"
  | "Initialized"
  | "Running"
  | "Paused"
  | "Stopped"
  | "Destroyed";

export class SystemLifecycle {
  private state: SystemLifecycleState = "Created";
  private history: SystemLifecycleState[] = ["Created"];

  getState(): SystemLifecycleState {
    return this.state;
  }

  setState(state: SystemLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): SystemLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: SystemLifecycleState): boolean {
    const transitions: Record<SystemLifecycleState, SystemLifecycleState[]> = {
      Created: ["Initialized", "Destroyed"],
      Initialized: ["Running", "Paused", "Destroyed"],
      Running: ["Paused", "Stopped", "Destroyed"],
      Paused: ["Running", "Stopped", "Destroyed"],
      Stopped: ["Running", "Destroyed"],
      Destroyed: []
    };

    return transitions[this.state].includes(to);
  }

  transition(to: SystemLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
