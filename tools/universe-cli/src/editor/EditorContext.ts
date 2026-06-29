export class EditorContext {
  private maxUndoSteps: number;
  private autosaveInterval: number;
  private showGrid: boolean;
  private snapToGrid: boolean;
  private gridSize: number;
  private theme: string;
  private language: string;
  private enableProfiling: boolean;
  private enableConsole: boolean;

  constructor() {
    this.maxUndoSteps = 100;
    this.autosaveInterval = 300;
    this.showGrid = true;
    this.snapToGrid = false;
    this.gridSize = 1.0;
    this.theme = "dark";
    this.language = "en";
    this.enableProfiling = true;
    this.enableConsole = true;
  }

  getMaxUndoSteps(): number {
    return this.maxUndoSteps;
  }

  setMaxUndoSteps(steps: number): void {
    this.maxUndoSteps = steps;
  }

  getAutosaveInterval(): number {
    return this.autosaveInterval;
  }

  setAutosaveInterval(interval: number): void {
    this.autosaveInterval = interval;
  }

  isShowGrid(): boolean {
    return this.showGrid;
  }

  setShowGrid(show: boolean): void {
    this.showGrid = show;
  }

  isSnapToGrid(): boolean {
    return this.snapToGrid;
  }

  setSnapToGrid(snap: boolean): void {
    this.snapToGrid = snap;
  }

  getGridSize(): number {
    return this.gridSize;
  }

  setGridSize(size: number): void {
    this.gridSize = size;
  }

  getTheme(): string {
    return this.theme;
  }

  setTheme(theme: string): void {
    this.theme = theme;
  }

  getLanguage(): string {
    return this.language;
  }

  setLanguage(language: string): void {
    this.language = language;
  }

  isProfilingEnabled(): boolean {
    return this.enableProfiling;
  }

  setProfilingEnabled(enabled: boolean): void {
    this.enableProfiling = enabled;
  }

  isConsoleEnabled(): boolean {
    return this.enableConsole;
  }

  setConsoleEnabled(enabled: boolean): void {
    this.enableConsole = enabled;
  }

  clone(): EditorContext {
    const cloned = new EditorContext();
    cloned.setMaxUndoSteps(this.maxUndoSteps);
    cloned.setAutosaveInterval(this.autosaveInterval);
    cloned.setShowGrid(this.showGrid);
    cloned.setSnapToGrid(this.snapToGrid);
    cloned.setGridSize(this.gridSize);
    cloned.setTheme(this.theme);
    cloned.setLanguage(this.language);
    cloned.setProfilingEnabled(this.enableProfiling);
    cloned.setConsoleEnabled(this.enableConsole);
    return cloned;
  }
}
