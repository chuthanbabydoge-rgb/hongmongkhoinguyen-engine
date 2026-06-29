import { NetworkLogger } from "./NetworkLogger.js";

export class Heartbeat {
  private interval = 1000;
  private lastHeartbeat = 0;
  private running = false;
  private logger: NetworkLogger;

  constructor(interval = 1000) {
    this.interval = interval;
    this.logger = new NetworkLogger();
  }

  start(): void {
    this.running = true;
    this.lastHeartbeat = Date.now();
    this.logger.info("Heartbeat started");
  }

  stop(): void {
    this.running = false;
    this.logger.info("Heartbeat stopped");
  }

  isRunning(): boolean {
    return this.running;
  }

  tick(deltaTime: number): void {
    if (!this.running) {
      return;
    }

    const now = Date.now();
    if (now - this.lastHeartbeat >= this.interval) {
      this.sendHeartbeat();
      this.lastHeartbeat = now;
    }
  }

  private sendHeartbeat(): void {
    this.logger.debug("Sending heartbeat");
  }

  setInterval(interval: number): void {
    this.interval = interval;
    this.logger.info(`Heartbeat interval set to ${interval}ms`);
  }

  getInterval(): number {
    return this.interval;
  }
}
