export class PingManager {
  private pings: Map<number, number> = new Map();
  private pingSequence: number;
  private enabled: boolean;

  constructor() {
    this.pingSequence = 0;
    this.enabled = true;
  }

  sendPing(): number {
    if (!this.enabled) {
      return -1;
    }
    const sequence = this.pingSequence++;
    this.pings.set(sequence, Date.now());
    return sequence;
  }

  receivePing(sequence: number): number | null {
    if (!this.enabled) {
      return null;
    }
    const timestamp = this.pings.get(sequence);
    if (timestamp === undefined) {
      return null;
    }
    this.pings.delete(sequence);
    return Date.now() - timestamp;
  }

  getPing(): number {
    if (this.pings.size === 0) {
      return 0;
    }
    const now = Date.now();
    const pings = Array.from(this.pings.values()).map(t => now - t);
    const sum = pings.reduce((a, b) => a + b, 0);
    return Math.floor(sum / pings.length);
  }

  getPendingCount(): number {
    return this.pings.size;
  }

  clear(): void {
    this.pings.clear();
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): PingManager {
    const manager = new PingManager();
    manager.pingSequence = this.pingSequence;
    manager.pings = new Map(this.pings);
    manager.enabled = this.enabled;
    return manager;
  }
}
