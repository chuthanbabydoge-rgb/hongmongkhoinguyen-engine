import { Snapshot } from "./Snapshot.js";

export class SnapshotHistory {
  private history: Map<number, Snapshot> = new Map();
  private maxHistory = 1000;

  constructor(maxHistory: number = 1000) {
    this.maxHistory = maxHistory;
  }

  add(snapshot: Snapshot): void {
    this.history.set(snapshot.tick, snapshot);
    if (this.history.size > this.maxHistory) {
      const keys = Array.from(this.history.keys());
      const oldestTick = Math.min(...keys);
      this.history.delete(oldestTick);
    }
  }

  get(tick: number): Snapshot | undefined {
    return this.history.get(tick);
  }

  getLatest(): Snapshot | undefined {
    const ticks = Array.from(this.history.keys());
    if (ticks.length === 0) {
      return undefined;
    }
    const latestTick = Math.max(...ticks);
    return this.history.get(latestTick);
  }

  getBefore(tick: number): Snapshot | undefined {
    const ticks = Array.from(this.history.keys()).filter((t) => t < tick);
    if (ticks.length === 0) {
      return undefined;
    }
    const beforeTick = Math.max(...ticks);
    return this.history.get(beforeTick);
  }

  getAfter(tick: number): Snapshot | undefined {
    const ticks = Array.from(this.history.keys()).filter((t) => t > tick);
    if (ticks.length === 0) {
      return undefined;
    }
    const afterTick = Math.min(...ticks);
    return this.history.get(afterTick);
  }

  remove(tick: number): boolean {
    return this.history.delete(tick);
  }

  clear(): void {
    this.history.clear();
  }

  getCount(): number {
    return this.history.size;
  }

  getMaxHistory(): number {
    return this.maxHistory;
  }

  setMaxHistory(max: number): void {
    this.maxHistory = max;
    while (this.history.size > this.maxHistory) {
      const oldestTick = Math.min(...Array.from(this.history.keys()));
      this.history.delete(oldestTick);
    }
  }

  clone(): SnapshotHistory {
    const history = new SnapshotHistory(this.maxHistory);
    this.history.forEach((snapshot, tick) => {
      history.history.set(tick, snapshot.clone());
    });
    return history;
  }
}
