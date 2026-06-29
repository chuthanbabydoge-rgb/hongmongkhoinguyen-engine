import { Snapshot } from "./Snapshot.js";
import { Rollback } from "./Rollback.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class LagCompensation {
  private rollback: Rollback;
  private logger: NetworkLogger;

  constructor() {
    this.rollback = new Rollback();
    this.logger = new NetworkLogger();
  }

  enable(): void {
    this.rollback.enable();
    this.logger.info("Lag compensation enabled");
  }

  disable(): void {
    this.rollback.disable();
    this.logger.info("Lag compensation disabled");
  }

  hitScan(origin: [number, number, number], direction: [number, number, number], latency: number): boolean {
    const targetTick = this.calculateTargetTick(latency);
    const state = this.rollback.restoreState(targetTick);

    if (!state) {
      this.logger.warn("No state available for lag compensation");
      return false;
    }

    // Perform hit scan on rewound state
    return this.performHitScan(origin, direction, state);
  }

  serverRewind(latency: number): Snapshot | null {
    const targetTick = this.calculateTargetTick(latency);
    return this.rollback.restoreState(targetTick);
  }

  private calculateTargetTick(latency: number): number {
    return Math.floor(Date.now() - latency);
  }

  private performHitScan(origin: [number, number, number], direction: [number, number, number], state: Snapshot): boolean {
    // Simplified hit scan implementation
    return false;
  }

  saveSnapshot(tick: number, snapshot: Snapshot): void {
    this.rollback.saveState(tick, snapshot);
  }

  tick(deltaTime: number): void {
    // Lag compensation tick
  }
}
