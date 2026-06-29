import { EventEmitter } from "events";
import { Transport } from "./Transport.js";
import { NetworkLogger } from "./NetworkLogger.js";

export interface ConnectionConfig {
  host: string;
  port: number;
  timeout?: number;
  heartbeatInterval?: number;
}

export class Connection extends EventEmitter {
  id: string;
  private host: string;
  private port: number;
  private transport: Transport;
  private logger: NetworkLogger;
  private connected = false;
  private latency = 0;
  private lastPing = 0;
  private createdAt: number;

  constructor(host: string, port: number, transport: Transport) {
    super();
    this.id = this.generateId();
    this.host = host;
    this.port = port;
    this.transport = transport;
    this.logger = new NetworkLogger();
    this.createdAt = Date.now();
  }

  async connect(): Promise<void> {
    if (this.connected) {
      throw new Error("Already connected");
    }

    this.logger.info(`Connecting to ${this.host}:${this.port}`);

    try {
      await this.transport.connect(this.host, this.port);
      this.connected = true;
      this.emit("connected");

      this.transport.on("data", (data) => {
        this.emit("data", data);
      });

      this.transport.on("error", (error) => {
        this.emit("error", error);
      });

      this.transport.on("close", () => {
        this.onDisconnected();
      });
    } catch (error) {
      this.logger.error("Connection failed", error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (!this.connected) {
      return;
    }

    this.logger.info("Disconnecting");
    await this.transport.disconnect();
    this.connected = false;
    this.emit("disconnected");
  }

  send(data: unknown, reliable = false): void {
    if (!this.connected) {
      this.logger.warn("Cannot send: not connected");
      return;
    }

    this.transport.send(data, reliable);
  }

  private onDisconnected(): void {
    this.connected = false;
    this.emit("disconnected");
  }

  tick(deltaTime: number): void {
    if (!this.connected) {
      return;
    }

    this.transport.tick(deltaTime);
  }

  ping(): number {
    const now = Date.now();
    this.lastPing = now;
    const rtt = this.calculateRTT();
    this.latency = rtt / 2;
    return this.latency;
  }

  private calculateRTT(): number {
    return Math.random() * 100;
  }

  getLatency(): number {
    return this.latency;
  }

  isConnected(): boolean {
    return this.connected;
  }

  getAge(): number {
    return Date.now() - this.createdAt;
  }

  private generateId(): string {
    return `conn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
