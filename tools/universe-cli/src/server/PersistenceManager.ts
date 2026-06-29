export class PersistenceManager {
  private enabled: boolean;
  private saveInterval: number;
  private autoSave: boolean;

  constructor(enabled: boolean = true, saveInterval: number = 60000, autoSave: boolean = true) {
    this.enabled = enabled;
    this.saveInterval = saveInterval;
    this.autoSave = autoSave;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setSaveInterval(interval: number): void {
    this.saveInterval = interval;
  }

  getSaveInterval(): number {
    return this.saveInterval;
  }

  setAutoSave(enabled: boolean): void {
    this.autoSave = enabled;
  }

  isAutoSaveEnabled(): boolean {
    return this.autoSave;
  }

  save(data: any): void {
    if (!this.enabled) {
      return;
    }
    console.log("Saving data:", data);
  }

  load(): any {
    if (!this.enabled) {
      return null;
    }
    console.log("Loading data");
    return null;
  }

  clone(): PersistenceManager {
    return new PersistenceManager(this.enabled, this.saveInterval, this.autoSave);
  }
}
