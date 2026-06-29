export class EditorStatistics {
  private totalEditors: number;
  private totalWindows: number;
  private totalCommands: number;
  private totalUndoOperations: number;
  private totalRedoOperations: number;

  constructor() {
    this.totalEditors = 0;
    this.totalWindows = 0;
    this.totalCommands = 0;
    this.totalUndoOperations = 0;
    this.totalRedoOperations = 0;
  }

  getTotalEditors(): number {
    return this.totalEditors;
  }

  incrementTotalEditors(): void {
    this.totalEditors++;
  }

  decrementTotalEditors(): void {
    this.totalEditors = Math.max(0, this.totalEditors - 1);
  }

  getTotalWindows(): number {
    return this.totalWindows;
  }

  incrementTotalWindows(): void {
    this.totalWindows++;
  }

  decrementTotalWindows(): void {
    this.totalWindows = Math.max(0, this.totalWindows - 1);
  }

  getTotalCommands(): number {
    return this.totalCommands;
  }

  incrementTotalCommands(): void {
    this.totalCommands++;
  }

  getTotalUndoOperations(): number {
    return this.totalUndoOperations;
  }

  incrementTotalUndoOperations(): void {
    this.totalUndoOperations++;
  }

  getTotalRedoOperations(): number {
    return this.totalRedoOperations;
  }

  incrementTotalRedoOperations(): void {
    this.totalRedoOperations++;
  }

  reset(): void {
    this.totalEditors = 0;
    this.totalWindows = 0;
    this.totalCommands = 0;
    this.totalUndoOperations = 0;
    this.totalRedoOperations = 0;
  }
}
