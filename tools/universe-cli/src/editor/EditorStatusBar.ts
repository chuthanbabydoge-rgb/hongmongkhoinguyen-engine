export interface StatusBarInfo {
  fps: number;
  memory: number;
  objects: number;
  triangles: number;
  drawCalls: number;
  selection: string;
  buildTarget: string;
  gitBranch: string;
}

export class EditorStatusBar {
  private info: StatusBarInfo;

  constructor() {
    this.info = {
      fps: 60,
      memory: 0,
      objects: 0,
      triangles: 0,
      drawCalls: 0,
      selection: "",
      buildTarget: "Windows",
      gitBranch: "main"
    };
  }

  getInfo(): StatusBarInfo {
    return this.info;
  }

  setFPS(fps: number): void {
    this.info.fps = fps;
  }

  getFPS(): number {
    return this.info.fps;
  }

  setMemory(memory: number): void {
    this.info.memory = memory;
  }

  getMemory(): number {
    return this.info.memory;
  }

  setObjects(count: number): void {
    this.info.objects = count;
  }

  getObjects(): number {
    return this.info.objects;
  }

  setTriangles(count: number): void {
    this.info.triangles = count;
  }

  getTriangles(): number {
    return this.info.triangles;
  }

  setDrawCalls(count: number): void {
    this.info.drawCalls = count;
  }

  getDrawCalls(): number {
    return this.info.drawCalls;
  }

  setSelection(selection: string): void {
    this.info.selection = selection;
  }

  getSelection(): string {
    return this.info.selection;
  }

  setBuildTarget(target: string): void {
    this.info.buildTarget = target;
  }

  getBuildTarget(): string {
    return this.info.buildTarget;
  }

  setGitBranch(branch: string): void {
    this.info.gitBranch = branch;
  }

  getGitBranch(): string {
    return this.info.gitBranch;
  }

  update(info: Partial<StatusBarInfo>): void {
    Object.assign(this.info, info);
  }

  reset(): void {
    this.info = {
      fps: 60,
      memory: 0,
      objects: 0,
      triangles: 0,
      drawCalls: 0,
      selection: "",
      buildTarget: "Windows",
      gitBranch: "main"
    };
  }

  clone(): EditorStatusBar {
    const cloned = new EditorStatusBar();
    cloned.update({ ...this.info });
    return cloned;
  }
}
