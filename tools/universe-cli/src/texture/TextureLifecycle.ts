export type TextureLifecycleState =
  | "Created"
  | "Imported"
  | "Validated"
  | "Loaded"
  | "Ready"
  | "Streaming"
  | "Unloaded"
  | "Disposed";

export class TextureLifecycle {
  private state: TextureLifecycleState = "Created";
  private history: TextureLifecycleState[] = ["Created"];

  getState(): TextureLifecycleState {
    return this.state;
  }

  setState(state: TextureLifecycleState): void {
    this.state = state;
    this.history.push(state);
  }

  getHistory(): TextureLifecycleState[] {
    return [...this.history];
  }

  canTransition(to: TextureLifecycleState): boolean {
    const transitions: Record<TextureLifecycleState, TextureLifecycleState[]> = {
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

  transition(to: TextureLifecycleState): boolean {
    if (this.canTransition(to)) {
      this.setState(to);
      return true;
    }
    return false;
  }
}
