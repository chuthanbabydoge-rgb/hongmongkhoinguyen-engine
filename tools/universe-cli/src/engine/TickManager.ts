export type TickType = "Physics" | "Animation" | "AI" | "Update" | "LateUpdate" | "Render" | "Server";

export class TickManager {
  private ticks = new Map<TickType, number>();
  private tickRates = new Map<TickType, number>();
  private accumulators = new Map<TickType, number>();

  constructor() {
    this.setupDefaultRates();
  }

  private setupDefaultRates(): void {
    this.tickRates.set("Physics", 60);
    this.tickRates.set("Animation", 60);
    this.tickRates.set("AI", 30);
    this.tickRates.set("Update", 60);
    this.tickRates.set("LateUpdate", 60);
    this.tickRates.set("Render", 60);
    this.tickRates.set("Server", 20);
  }

  tick(type: TickType, deltaTime: number): void {
    const rate = this.tickRates.get(type) ?? 60;
    const accumulator = this.accumulators.get(type) ?? 0;
    const newAccumulator = accumulator + deltaTime;
    const interval = 1 / rate;

    let currentAccumulator = newAccumulator;
    let tickCount = 0;

    while (currentAccumulator >= interval) {
      currentAccumulator -= interval;
      tickCount++;
    }

    this.accumulators.set(type, currentAccumulator);
    this.ticks.set(type, (this.ticks.get(type) ?? 0) + tickCount);
  }

  getTickCount(type: TickType): number {
    return this.ticks.get(type) ?? 0;
  }

  setTickRate(type: TickType, rate: number): void {
    this.tickRates.set(type, rate);
  }

  getTickRate(type: TickType): number {
    return this.tickRates.get(type) ?? 60;
  }

  resetTicks(type?: TickType): void {
    if (type) {
      this.ticks.set(type, 0);
      this.accumulators.set(type, 0);
    } else {
      for (const key of this.ticks.keys()) {
        this.ticks.set(key, 0);
        this.accumulators.set(key, 0);
      }
    }
  }

  clear(): void {
    this.ticks.clear();
    this.tickRates.clear();
    this.accumulators.clear();
  }
}
