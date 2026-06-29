import { Snapshot } from "./Snapshot.js";

export class SnapshotBuffer {
  private snapshots: Snapshot[] = [];
  private maxSize = 100;

  constructor(maxSize: number = 100) {
    this.maxSize = maxSize;
  }

  add(snapshot: Snapshot): void {
    this.snapshots.push(snapshot);
    if (this.snapshots.length > this.maxSize) {
      this.snapshots.shift();
    }
  }

  get(tick: number): Snapshot | undefined {
    return this.snapshots.find((s) => s.tick === tick);
  }

  getLatest(): Snapshot | undefined {
    return this.snapshots[this.snapshots.length - 1];
  }

  getRange(startTick: number, endTick: number): Snapshot[] {
    return this.snapshots.filter((s) => s.tick >= startTick && s.tick <= endTick);
  }

  remove(tick: number): boolean {
    const index = this.snapshots.findIndex((s) => s.tick === tick);
    if (index > -1) {
      this.snapshots.splice(index, 1);
      return true;
    }
    return false;
  }

  clear(): void {
    this.snapshots = [];
  }

  getCount(): number {
    return this.snapshots.length;
  }

  getMaxSize(): number {
    return this.maxSize;
  }

  setMaxSize(size: number): void {
    this.maxSize = size;
    while (this.snapshots.length > this.maxSize) {
      this.snapshots.shift();
    }
  }

  clone(): SnapshotBuffer {
    const buffer = new SnapshotBuffer(this.maxSize);
    buffer.snapshots = this.snapshots.map((s) => s.clone());
    return buffer;
  }
}
