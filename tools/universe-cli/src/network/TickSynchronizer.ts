import { NetworkLogger } from "./NetworkLogger.js";

export class TickSynchronizer {
  private serverTick = 0;
  private clientTick = 0;
  private tickRate = 30;
  private tickAccumulator = 0;
  private logger: NetworkLogger;

  constructor(tickRate = 30) {
    this.tickRate = tickRate;
    this.logger = new NetworkLogger();
  }

  setTickRate(rate: number): void {
    this.tickRate = rate;
    this.logger.info(`Tick rate set to ${rate}`);
  }

  getTickRate(): number {
    return this.tickRate;
  }

  getServerTick(): number {
    return this.serverTick;
  }

  getClientTick(): number {
    return this.clientTick;
  }

  incrementServerTick(): void {
    this.serverTick++;
  }

  incrementClientTick(): void {
    this.clientTick++;
  }

  syncServerTick(tick: number): void {
    this.serverTick = tick;
    this.logger.debug(`Synced server tick to ${tick}`);
  }

  syncClientTick(tick: number): void {
    this.clientTick = tick;
    this.logger.debug(`Synced client tick to ${tick}`);
  }

  tick(deltaTime: number): number {
    this.tickAccumulator += deltaTime;
    const tickInterval = 1 / this.tickRate;

    let ticks = 0;
    while (this.tickAccumulator >= tickInterval) {
      this.tickAccumulator -= tickInterval;
      this.incrementClientTick();
      ticks++;
    }

    return ticks;
  }
}
