import { HistoryManager, HistoryAction } from "./HistoryManager.js";

export class UndoManager {
  private historyManager: HistoryManager;

  constructor(capacity: number = 100) {
    this.historyManager = new HistoryManager(capacity);
  }

  push(action: HistoryAction): void {
    this.historyManager.push(action);
  }

  undo(): boolean {
    return this.historyManager.undo();
  }

  canUndo(): boolean {
    return this.historyManager.canUndo();
  }

  getUndoCount(): number {
    return this.historyManager.getUndoCount();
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
