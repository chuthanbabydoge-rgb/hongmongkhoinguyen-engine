export class SaveManager {
  private saves: Map<string, any> = new Map();
  private maxSaves: number;

  constructor(maxSaves: number = 100) {
    this.maxSaves = maxSaves;
  }

  setMaxSaves(max: number): void {
    this.maxSaves = max;
  }

  getMaxSaves(): number {
    return this.maxSaves;
  }

  createSave(id: string, data: any): void {
    if (this.saves.size >= this.maxSaves) {
      this.removeOldestSave();
    }
    this.saves.set(id, { data, timestamp: Date.now() });
  }

  loadSave(id: string): any | undefined {
    const save = this.saves.get(id);
    return save ? save.data : undefined;
  }

  removeSave(id: string): boolean {
    return this.saves.delete(id);
  }

  private removeOldestSave(): void {
    let oldestId: string | null = null;
    let oldestTime = Infinity;

    this.saves.forEach((save, id) => {
      if (save.timestamp < oldestTime) {
        oldestTime = save.timestamp;
        oldestId = id;
      }
    });

    if (oldestId) {
      this.saves.delete(oldestId);
    }
  }

  getSaveCount(): number {
    return this.saves.size;
  }

  clear(): void {
    this.saves.clear();
  }

  clone(): SaveManager {
    const manager = new SaveManager(this.maxSaves);
    this.saves.forEach((save, id) => {
      manager.saves.set(id, { ...save });
    });
    return manager;
  }
}
