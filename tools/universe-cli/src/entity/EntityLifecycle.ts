export type EntityLifecycleState =
  | "Created"
  | "Loaded"
  | "Validated"
  | "Active"
  | "Inactive"
  | "Destroyed"
  | "Disposed"
  | "Saved";

export class EntityLifecycleManager {
  private state: EntityLifecycleState = "Created";
  private history: EntityLifecycleState[] = ["Created"];

  getState(): EntityLifecycleState {
    return this.state;
  }

  setState(state: EntityLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): EntityLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: EntityLifecycleState): boolean {
    const transitions: Record<EntityLifecycleState, EntityLifecycleState[]> = {
      Created: ["Loaded", "Disposed"],
      Loaded: ["Validated", "Disposed"],
      Validated: ["Active", "Disposed"],
      Active: ["Inactive", "Destroyed", "Disposed", "Saved"],
      Inactive: ["Active", "Destroyed", "Disposed", "Saved"],
      Destroyed: ["Disposed"],
      Disposed: [],
      Saved: ["Active", "Inactive", "Destroyed", "Disposed"]
    };

    return transitions[this.state].includes(to);
  }

  transition(to: EntityLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
