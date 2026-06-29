import { Snapshot } from "./Snapshot.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class Rollback {
  private stateHistory = new Map<number, Snapshot>();
  private rollbackWindow = 1000;
  private enabled = false;
  private logger: NetworkLogger;

  constructor() {
    this.logger = new NetworkLogger();
  }

  enable(): void {
    this.enabled = true;
    this.logger.info("Rollback enabled");
  }

  disable(): void {
    this.enabled = false;
    this.logger.info("Rollback disabled");
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  saveState(tick: number, state: Snapshot): void {
    if (!this.enabled) {
      return;
    }

    this.stateHistory.set(tick, state);
    this.cleanupOldStates();
    this.logger.debug(`Saved state for tick ${tick}`);
  }

  restoreState(tick: number): Snapshot | null {
    if (!this.enabled) {
      return null;
    }

    const state = this.stateHistory.get(tick);
    if (state) {
      this.logger.debug(`Restored state for tick ${tick}`);
      return state;
    }

    this.logger.warn(`State not found for tick ${tick}`);
    return null;
  }

  replayInputs(tick: number, inputs: unknown[]): void {
    if (!this.enabled) {
      return;
    }

    this.logger.debug(`Replaying inputs for tick ${tick}`);
  }

  private cleanupOldStates(): void {
    const now = Date.now();
    const cutoff = now - this.rollbackWindow;

    for (const [tick, state] of this.stateHistory.entries()) {
      if (state.timestamp < cutoff) {
        this.stateHistory.delete(tick);
      }
    }
  }

  clear(): void {
    this.stateHistory.clear();
    this.logger.debug("Cleared rollback state history");
  }
}
