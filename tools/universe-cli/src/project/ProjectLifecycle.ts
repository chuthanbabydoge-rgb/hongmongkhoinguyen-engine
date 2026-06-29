import { ProjectState } from "./Project.js";

export class ProjectLifecycleManager {
  private states = new Map<string, ProjectState>();
  private history = new Map<string, ProjectState[]>();

  transition(projectId: string, from: ProjectState, to: ProjectState): boolean {
    const currentState = this.states.get(projectId);
    if (currentState !== from) {
      return false;
    }

    const validTransitions: Record<ProjectState, ProjectState[]> = {
      created: ["loaded"],
      loaded: ["validated"],
      validated: ["opened"],
      opened: ["running", "closed"],
      running: ["building", "closed"],
      building: ["built"],
      built: ["closed"],
      closed: ["disposed"],
      disposed: []
    };

    if (!validTransitions[from].includes(to)) {
      return false;
    }

    this.states.set(projectId, to);
    const history = this.history.get(projectId) ?? [];
    history.push(to);
    this.history.set(projectId, history);
    return true;
  }

  getState(projectId: string): ProjectState | undefined {
    return this.states.get(projectId);
  }

  setState(projectId: string, state: ProjectState): void {
    this.states.set(projectId, state);
  }

  getHistory(projectId: string): ProjectState[] {
    return this.history.get(projectId) ?? [];
  }

  clear(projectId: string): void {
    this.states.delete(projectId);
    this.history.delete(projectId);
  }

  clearAll(): void {
    this.states.clear();
    this.history.clear();
  }
}
