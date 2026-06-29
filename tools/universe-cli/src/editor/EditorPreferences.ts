export class EditorPreferences {
  private theme: string;
  private language: string;
  private fontSize: number;
  private showGrid: boolean;
  private snapToGrid: boolean;
  private gridSize: number;
  private autosaveEnabled: boolean;
  private autosaveInterval: number;
  private maxUndoSteps: number;

  constructor() {
    this.theme = "dark";
    this.language = "en";
    this.fontSize = 14;
    this.showGrid = true;
    this.snapToGrid = false;
    this.gridSize = 1.0;
    this.autosaveEnabled = true;
    this.autosaveInterval = 300;
    this.maxUndoSteps = 100;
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

  getFontSize(): number {
    return this.fontSize;
  }

  setFontSize(size: number): void {
    this.fontSize = size;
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

  getMaxUndoSteps(): number {
    return this.maxUndoSteps;
  }

  setMaxUndoSteps(steps: number): void {
    this.maxUndoSteps = steps;
  }

  reset(): void {
    this.theme = "dark";
    this.language = "en";
    this.fontSize = 14;
    this.showGrid = true;
    this.snapToGrid = false;
    this.gridSize = 1.0;
    this.autosaveEnabled = true;
    this.autosaveInterval = 300;
    this.maxUndoSteps = 100;
  }

  clone(): EditorPreferences {
    const cloned = new EditorPreferences();
    cloned.setTheme(this.theme);
    cloned.setLanguage(this.language);
    cloned.setFontSize(this.fontSize);
    cloned.setShowGrid(this.showGrid);
    cloned.setSnapToGrid(this.snapToGrid);
    cloned.setGridSize(this.gridSize);
    cloned.setAutosaveEnabled(this.autosaveEnabled);
    cloned.setAutosaveInterval(this.autosaveInterval);
    cloned.setMaxUndoSteps(this.maxUndoSteps);
    return cloned;
  }
}
