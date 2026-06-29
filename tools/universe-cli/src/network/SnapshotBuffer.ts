import { Snapshot } from "./Snapshot.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class SnapshotBuffer {
  private buffer: Snapshot[] = [];
  private maxSize = 1000;
  private logger: NetworkLogger;

  constructor(maxSize = 1000) {
    this.maxSize = maxSize;
    this.logger = new NetworkLogger();
  }

  add(snapshot: Snapshot): void {
    this.buffer.push(snapshot);

    if (this.buffer.length > this.maxSize) {
      this.buffer.shift();
    }

    this.logger.debug(`Added snapshot ${snapshot.id} to buffer`);
  }

  get(tick: number): Snapshot | undefined {
    return this.buffer.find(s => s.tick === tick);
  }

  getLatest(): Snapshot | undefined {
    return this.buffer[this.buffer.length - 1];
  }

  getRange(startTick: number, endTick: number): Snapshot[] {
    return this.buffer.filter(s => s.tick >= startTick && s.tick <= endTick);
  }

  clear(): void {
    this.buffer = [];
    this.logger.debug("Cleared snapshot buffer");
  }

  size(): number {
    return this.buffer.length;
  }
}
