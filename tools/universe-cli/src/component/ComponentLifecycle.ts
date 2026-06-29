export type ComponentLifecycleState =
  | "Created"
  | "Initialized"
  | "Attached"
  | "Detached"
  | "Destroyed"
  | "Validated";

export class ComponentLifecycle {
  private state: ComponentLifecycleState = "Created";
  private history: ComponentLifecycleState[] = ["Created"];

  getState(): ComponentLifecycleState {
    return this.state;
  }

  setState(state: ComponentLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): ComponentLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: ComponentLifecycleState): boolean {
    const transitions: Record<ComponentLifecycleState, ComponentLifecycleState[]> = {
      Created: ["Initialized", "Destroyed"],
      Initialized: ["Attached", "Destroyed"],
      Attached: ["Detached", "Destroyed"],
      Detached: ["Attached", "Destroyed"],
      Destroyed: [],
      Validated: ["Attached", "Destroyed"]
    };

    return transitions[this.state].includes(to);
  }

  transition(to: ComponentLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
