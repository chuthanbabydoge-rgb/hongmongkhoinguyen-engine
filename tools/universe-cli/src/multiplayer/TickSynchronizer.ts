export class TickSynchronizer {
  private tickRate: number;
  private currentTick: number;
  private lastTickTime: number;

  constructor(tickRate: number = 30) {
    this.tickRate = tickRate;
    this.currentTick = 0;
    this.lastTickTime = Date.now();
  }

  setTickRate(rate: number): void {
    this.tickRate = rate;
  }

  getTickRate(): number {
    return this.tickRate;
  }

  getCurrentTick(): number {
    return this.currentTick;
  }

  setCurrentTick(tick: number): void {
    this.currentTick = tick;
  }

  shouldTick(): boolean {
    const now = Date.now();
    const elapsed = now - this.lastTickTime;
    const tickInterval = 1000 / this.tickRate;
    if (elapsed >= tickInterval) {
      this.lastTickTime = now;
      return true;
    }
    return false;
  }

  tick(): void {
    this.currentTick++;
  }

  reset(): void {
    this.currentTick = 0;
    this.lastTickTime = Date.now();
  }
}
