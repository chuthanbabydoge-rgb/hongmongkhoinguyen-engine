export enum ToolType {
  Select,
  Move,
  Rotate,
  Scale,
  Pan,
  Zoom
}

export enum CoordinateSpace {
  World,
  Local,
  Screen
}

export class EditorToolbar {
  private currentTool: ToolType;
  private coordinateSpace: CoordinateSpace;
  private snapEnabled: boolean;
  private snapValue: number;
  private playEnabled: boolean;
  private pauseEnabled: boolean;
  private stepEnabled: boolean;

  constructor() {
    this.currentTool = ToolType.Select;
    this.coordinateSpace = CoordinateSpace.World;
    this.snapEnabled = false;
    this.snapValue = 0.1;
    this.playEnabled = true;
    this.pauseEnabled = false;
    this.stepEnabled = false;
  }

  getCurrentTool(): ToolType {
    return this.currentTool;
  }

  setTool(tool: ToolType): void {
    this.currentTool = tool;
  }

  getCoordinateSpace(): CoordinateSpace {
    return this.coordinateSpace;
  }

  setCoordinateSpace(space: CoordinateSpace): void {
    this.coordinateSpace = space;
  }

  toggleCoordinateSpace(): void {
    this.coordinateSpace = this.coordinateSpace === CoordinateSpace.World 
      ? CoordinateSpace.Local 
      : CoordinateSpace.World;
  }

  isSnapEnabled(): boolean {
    return this.snapEnabled;
  }

  setSnapEnabled(enabled: boolean): void {
    this.snapEnabled = enabled;
  }

  toggleSnap(): void {
    this.snapEnabled = !this.snapEnabled;
  }

  getSnapValue(): number {
    return this.snapValue;
  }

  setSnapValue(value: number): void {
    this.snapValue = value;
  }

  isPlayEnabled(): boolean {
    return this.playEnabled;
  }

  setPlayEnabled(enabled: boolean): void {
    this.playEnabled = enabled;
  }

  isPauseEnabled(): boolean {
    return this.pauseEnabled;
  }

  setPauseEnabled(enabled: boolean): void {
    this.pauseEnabled = enabled;
  }

  isStepEnabled(): boolean {
    return this.stepEnabled;
  }

  setStepEnabled(enabled: boolean): void {
    this.stepEnabled = enabled;
  }

  play(): void {
    this.playEnabled = false;
    this.pauseEnabled = true;
    this.stepEnabled = true;
  }

  pause(): void {
    this.playEnabled = true;
    this.pauseEnabled = false;
    this.stepEnabled = true;
  }

  stop(): void {
    this.playEnabled = true;
    this.pauseEnabled = false;
    this.stepEnabled = false;
  }

  step(): void {
  }

  clone(): EditorToolbar {
    const cloned = new EditorToolbar();
    cloned.setTool(this.currentTool);
    cloned.setCoordinateSpace(this.coordinateSpace);
    cloned.setSnapEnabled(this.snapEnabled);
    cloned.setSnapValue(this.snapValue);
    cloned.setPlayEnabled(this.playEnabled);
    cloned.setPauseEnabled(this.pauseEnabled);
    cloned.setStepEnabled(this.stepEnabled);
    return cloned;
  }
}
