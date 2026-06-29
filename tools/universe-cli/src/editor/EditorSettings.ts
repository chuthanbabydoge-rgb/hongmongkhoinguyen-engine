export class EditorSettings {
  private maxUndoSteps: number;
  private autosaveEnabled: boolean;
  private autosaveInterval: number;
  private showGrid: boolean;
  private snapToGrid: boolean;
  private gridSize: number;
  private theme: string;
  private language: string;

  constructor() {
    this.maxUndoSteps = 100;
    this.autosaveEnabled = true;
    this.autosaveInterval = 300;
    this.showGrid = true;
    this.snapToGrid = false;
    this.gridSize = 1.0;
    this.theme = "dark";
    this.language = "en";
  }

  getMaxUndoSteps(): number {
    return this.maxUndoSteps;
  }

  setMaxUndoSteps(steps: number): void {
    this.maxUndoSteps = steps;
  }

  isAutosaveEnabled(): boolean {
    return this.autosaveEnabled;
  }

  setAutosaveEnabled(enabled: boolean): void {
    this.autosaveEnabled = enabled;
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

  reset(): void {
    this.maxUndoSteps = 100;
    this.autosaveEnabled = true;
    this.autosaveInterval = 300;
    this.showGrid = true;
    this.snapToGrid = false;
    this.gridSize = 1.0;
    this.theme = "dark";
    this.language = "en";
  }

  clone(): EditorSettings {
    const cloned = new EditorSettings();
    cloned.setMaxUndoSteps(this.maxUndoSteps);
    cloned.setAutosaveEnabled(this.autosaveEnabled);
    cloned.setAutosaveInterval(this.autosaveInterval);
    cloned.setShowGrid(this.showGrid);
    cloned.setSnapToGrid(this.snapToGrid);
    cloned.setGridSize(this.gridSize);
    cloned.setTheme(this.theme);
    cloned.setLanguage(this.language);
    return cloned;
  }
}
