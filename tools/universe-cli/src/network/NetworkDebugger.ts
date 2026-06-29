import { NetworkLogger } from "./NetworkLogger.js";

export class NetworkDebugger {
  private enabled = false;
  private modes = new Set<string>();
  private logger: NetworkLogger;

  constructor() {
    this.logger = new NetworkLogger();
    this.modes.add("packet");
    this.modes.add("rpc");
    this.modes.add("replication");
  }

  enable(): void {
    this.enabled = true;
    this.logger.info("Network debugger enabled");
  }

  disable(): void {
    this.enabled = false;
    this.logger.info("Network debugger disabled");
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  enableMode(mode: string): void {
    this.modes.add(mode);
    this.logger.info(`Enabled debug mode: ${mode}`);
  }

  disableMode(mode: string): void {
    this.modes.delete(mode);
    this.logger.info(`Disabled debug mode: ${mode}`);
  }

  getModes(): string[] {
    return Array.from(this.modes);
  }

  logPacket(packet: unknown): void {
    if (!this.enabled || !this.modes.has("packet")) {
      return;
    }

    this.logger.debug("Packet:", packet);
  }

  logRPC(name: string, args: unknown[]): void {
    if (!this.enabled || !this.modes.has("rpc")) {
      return;
    }

    this.logger.debug(`RPC: ${name}`, args);
  }

  logReplication(entityId: string, data: unknown): void {
    if (!this.enabled || !this.modes.has("replication")) {
      return;
    }

    this.logger.debug(`Replication: ${entityId}`, data);
  }

  logPrediction(tick: number, input: unknown): void {
    if (!this.enabled || !this.modes.has("prediction")) {
      return;
    }

    this.logger.debug(`Prediction: ${tick}`, input);
  }

  logRollback(tick: number): void {
    if (!this.enabled || !this.modes.has("rollback")) {
      return;
    }

    this.logger.debug(`Rollback: ${tick}`);
  }
}
