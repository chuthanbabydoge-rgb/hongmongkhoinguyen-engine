import { NetworkLogger } from "./NetworkLogger.js";

export interface InputState {
  tick: number;
  input: unknown;
  timestamp: number;
}

export class Prediction {
  private inputBuffer: InputState[] = [];
  private enabled = false;
  private logger: NetworkLogger;

  constructor() {
    this.logger = new NetworkLogger();
  }

  enable(): void {
    this.enabled = true;
    this.logger.info("Client prediction enabled");
  }

  disable(): void {
    this.enabled = false;
    this.logger.info("Client prediction disabled");
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  addInput(input: unknown, tick: number): void {
    if (!this.enabled) {
      return;
    }

    const state: InputState = {
      tick,
      input,
      timestamp: Date.now()
    };

    this.inputBuffer.push(state);
    this.logger.debug(`Added input for tick ${tick}`);
  }

  getInput(tick: number): InputState | undefined {
    return this.inputBuffer.find(s => s.tick === tick);
  }

  removeInputsBefore(tick: number): void {
    this.inputBuffer = this.inputBuffer.filter(s => s.tick >= tick);
  }

  clear(): void {
    this.inputBuffer = [];
    this.logger.debug("Cleared input buffer");
  }

  tick(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    // Process inputs
  }
}
