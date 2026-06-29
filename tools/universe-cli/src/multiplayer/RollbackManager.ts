export class RollbackManager {
  private enabled: boolean;
  private stateHistory: Map<number, any> = new Map();
  private maxHistory: number;

  constructor(enabled: boolean = true, maxHistory: number = 100) {
    this.enabled = enabled;
    this.maxHistory = maxHistory;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  saveState(tick: number, state: any): void {
    if (!this.enabled) {
      return;
    }
    this.stateHistory.set(tick, { ...state });
    this.trimHistory();
  }

  getState(tick: number): any | undefined {
    return this.stateHistory.get(tick);
  }

  rollback(tick: number): any | undefined {
    if (!this.enabled) {
      return undefined;
    }
    return this.stateHistory.get(tick);
  }

  clear(): void {
    this.stateHistory.clear();
  }

  private trimHistory(): void {
    if (this.stateHistory.size <= this.maxHistory) {
      return;
    }
    const ticks = Array.from(this.stateHistory.keys()).sort((a, b) => a - b);
    const toRemove = ticks.slice(0, ticks.length - this.maxHistory);
    toRemove.forEach((tick) => this.stateHistory.delete(tick));
  }

  setMaxHistory(max: number): void {
    this.maxHistory = max;
  }

  getMaxHistory(): number {
    return this.maxHistory;
  }

  getHistoryCount(): number {
    return this.stateHistory.size;
  }
}
