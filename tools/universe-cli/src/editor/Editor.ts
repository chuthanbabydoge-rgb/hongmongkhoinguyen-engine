export enum EditorState {
  Stopped,
  Starting,
  Running,
  Paused,
  Stopping
}

export class Editor {
  private id: string;
  private state: EditorState;
  private projectPath: string | null;
  private startTime: number;

  constructor(id: string) {
    this.id = id;
    this.state = EditorState.Stopped;
    this.projectPath = null;
    this.startTime = 0;
  }

  getId(): string {
    return this.id;
  }

  getState(): EditorState {
    return this.state;
  }

  setState(state: EditorState): void {
    this.state = state;
  }

  getProjectPath(): string | null {
    return this.projectPath;
  }

  setProjectPath(path: string): void {
    this.projectPath = path;
  }

  getStartTime(): number {
    return this.startTime;
  }

  setStartTime(time: number): void {
    this.startTime = time;
  }

  isRunning(): boolean {
    return this.state === EditorState.Running;
  }

  isPaused(): boolean {
    return this.state === EditorState.Paused;
  }

  clone(): Editor {
    const cloned = new Editor(this.id);
    cloned.setState(this.state);
    cloned.setProjectPath(this.projectPath || "");
    cloned.setStartTime(this.startTime);
    return cloned;
  }
}
