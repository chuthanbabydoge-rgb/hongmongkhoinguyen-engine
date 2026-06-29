export interface HistoryAction {
  type: string;
  description: string;
  undo: () => void;
  redo: () => void;
  timestamp: number;
}

export class HistoryManager {
  private undoStack: HistoryAction[];
  private redoStack: HistoryAction[];
  private capacity: number;

  constructor(capacity: number = 100) {
    this.undoStack = [];
    this.redoStack = [];
    this.capacity = capacity;
  }

  push(action: HistoryAction): void {
    this.undoStack.push(action);
    this.redoStack = [];
    
    if (this.undoStack.length > this.capacity) {
      this.undoStack.shift();
    }
  }

  undo(): boolean {
    if (this.undoStack.length === 0) {
      return false;
    }

    const action = this.undoStack.pop()!;
    action.undo();
    this.redoStack.push(action);
    return true;
  }

  redo(): boolean {
    if (this.redoStack.length === 0) {
      return false;
    }

    const action = this.redoStack.pop()!;
    action.redo();
    this.undoStack.push(action);
    return true;
  }

  canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  getUndoCount(): number {
    return this.undoStack.length;
  }

  getRedoCount(): number {
    return this.redoStack.length;
  }

  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
  }

  setCapacity(capacity: number): void {
    this.capacity = capacity;
    while (this.undoStack.length > this.capacity) {
      this.undoStack.shift();
    }
  }

  getCapacity(): number {
    return this.capacity;
  }
}
