import { EventEmitter } from "events";
import { NetworkSettings } from "./NetworkSettings.js";
import { Connection } from "./Connection.js";
import { Transport } from "./Transport.js";
import { UDPTransport } from "./UDPTransport.js";
import { Prediction } from "./Prediction.js";
import { SnapshotInterpolation } from "./SnapshotInterpolation.js";
import { RPCManager } from "./RPCManager.js";
import { ReplicationManager } from "./ReplicationManager.js";
import { NetworkLogger } from "./NetworkLogger.js";
import { NetworkStatistics } from "./NetworkStatistics.js";
import { Heartbeat } from "./Heartbeat.js";

export class NetworkClient extends EventEmitter {
  private host: string;
  private port: number;
  private settings: NetworkSettings;
  private connection: Connection | null = null;
  private transport: Transport;
  private prediction: Prediction;
  private interpolation: SnapshotInterpolation;
  private rpcManager: RPCManager;
  private replicationManager: ReplicationManager;
  private logger: NetworkLogger;
  private statistics: NetworkStatistics;
  private heartbeat: Heartbeat;
  private connected = false;

  constructor(host: string, port: number, settings: NetworkSettings) {
    super();
    this.host = host;
    this.port = port;
    this.settings = settings;
    this.transport = new UDPTransport();
    this.prediction = new Prediction();
    this.interpolation = new SnapshotInterpolation();
    this.rpcManager = new RPCManager();
    this.replicationManager = new ReplicationManager();
    this.logger = new NetworkLogger();
    this.statistics = new NetworkStatistics();
    this.heartbeat = new Heartbeat();
  }

  async connect(): Promise<void> {
    if (this.connected) {
      throw new Error("Already connected");
    }

    this.logger.info(`Connecting to ${this.host}:${this.port}`);

    try {
      this.connection = new Connection(this.host, this.port, this.transport);
      this.connection.on("connected", () => this.onConnected());
      this.connection.on("disconnected", () => this.onDisconnected());
      this.connection.on("data", (data) => this.onData(data));
      this.connection.on("error", (error) => this.onError(error));

      await this.connection.connect();

      if (this.settings.isPredictionEnabled()) {
        this.prediction.enable();
      }

      if (this.settings.isInterpolationEnabled()) {
        this.interpolation.enable();
      }

      this.heartbeat.start();
      this.connected = true;
    } catch (error) {
      this.logger.error("Connection failed", error);
      this.emit("error", error);
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    if (!this.connected) {
      return;
    }

    this.logger.info("Disconnecting");

    this.heartbeat.stop();

    if (this.connection) {
      await this.connection.disconnect();
      this.connection = null;
    }

    this.prediction.disable();
    this.interpolation.disable();
    this.connected = false;
    this.emit("disconnected");
  }

  async reconnect(): Promise<void> {
    await this.disconnect();
    await this.connect();
  }

  send(data: unknown, reliable = false): void {
    if (!this.connection) {
      this.logger.warn("Cannot send: not connected");
      return;
    }

    this.connection.send(data, reliable);
    this.statistics.trackSent(data);
  }

  callRPC(name: string, ...args: unknown[]): void {
    this.rpcManager.callClient(name, ...args);
  }

  private onConnected(): void {
    this.logger.info("Connected to server");
    this.emit("connected");
  }

  private onDisconnected(): void {
    this.logger.info("Disconnected from server");
    this.connected = false;
    this.emit("disconnected");
  }

  private onData(data: unknown): void {
    this.statistics.trackReceived(data);
    this.emit("data", data);
  }

  private onError(error: unknown): void {
    this.logger.error("Connection error", error);
    this.emit("error", error);
  }

  tick(deltaTime: number): void {
    if (!this.connected) {
      return;
    }

    this.prediction.tick(deltaTime);
    this.interpolation.tick(deltaTime);
    this.heartbeat.tick(deltaTime);

    if (this.connection) {
      this.connection.tick(deltaTime);
    }
  }

  getLatency(): number {
    return this.connection ? this.connection.getLatency() : 0;
  }

  isConnected(): boolean {
    return this.connected;
  }

  getStatistics(): NetworkStatistics {
    return this.statistics;
  }
}
