import { HistoryManager, HistoryAction } from "./HistoryManager.js";

export class RedoManager {
  private historyManager: HistoryManager;

  constructor(capacity: number = 100) {
    this.historyManager = new HistoryManager(capacity);
  }

  push(action: HistoryAction): void {
    this.historyManager.push(action);
  }

  redo(): boolean {
    return this.historyManager.redo();
  }

  canRedo(): boolean {
    return this.historyManager.canRedo();
  }

  getRedoCount(): number {
    return this.historyManager.getRedoCount();
  }

  clear(): void {
    this.historyManager.clear();
  }

  setCapacity(capacity: number): void {
    this.historyManager.setCapacity(capacity);
  }

  getCapacity(): number {
    return this.historyManager.getCapacity();
  }

  getHistoryManager(): HistoryManager {
    return this.historyManager;
  }
}
