import { EventEmitter } from "events";
import { NetworkSettings } from "./NetworkSettings.js";
import { ConnectionManager } from "./ConnectionManager.js";
import { Transport } from "./Transport.js";
import { UDPTransport } from "./UDPTransport.js";
import { ReplicationManager } from "./ReplicationManager.js";
import { RPCManager } from "./RPCManager.js";
import { InterestManager } from "./InterestManager.js";
import { NetworkLogger } from "./NetworkLogger.js";
import { NetworkStatistics } from "./NetworkStatistics.js";
import { NetworkSession } from "./NetworkSession.js";

export class NetworkServer extends EventEmitter {
  private port: number;
  private settings: NetworkSettings;
  private connectionManager: ConnectionManager;
  private transport: Transport;
  private replicationManager: ReplicationManager;
  private rpcManager: RPCManager;
  private interestManager: InterestManager;
  private logger: NetworkLogger;
  private statistics: NetworkStatistics;
  private sessions = new Map<string, NetworkSession>();
  private running = false;
  private currentTick = 0;

  constructor(port: number, settings: NetworkSettings) {
    super();
    this.port = port;
    this.settings = settings;
    this.transport = new UDPTransport();
    this.connectionManager = new ConnectionManager(this.transport, settings);
    this.replicationManager = new ReplicationManager();
    this.rpcManager = new RPCManager();
    this.interestManager = new InterestManager();
    this.logger = new NetworkLogger();
    this.statistics = new NetworkStatistics();

    this.connectionManager.on("connected", (connection: any) => this.onConnected(connection));
    this.connectionManager.on("disconnected", (connection: any) => this.onDisconnected(connection));
    this.connectionManager.on("data", (connection: any, data: unknown) => this.onData(connection, data));
  }

  async start(): Promise<void> {
    if (this.running) {
      throw new Error("Server already running");
    }

    this.logger.info(`Starting server on port ${this.port}`);

    try {
      await this.connectionManager.start(this.port);
      this.running = true;
      this.emit("started", { port: this.port });
    } catch (error) {
      this.logger.error("Failed to start server", error);
      throw error;
    }
  }

  async stop(): Promise<void> {
    if (!this.running) {
      return;
    }

    this.logger.info("Stopping server");

    await this.connectionManager.stop();

    for (const session of this.sessions.values()) {
      session.destroy();
    }
    this.sessions.clear();

    this.running = false;
    this.emit("stopped");
  }

  broadcast(data: unknown, reliable = false): void {
    this.connectionManager.broadcast(data, reliable);
    this.statistics.trackBroadcast(data);
  }

  sendTo(connectionId: string, data: unknown, reliable = false): void {
    this.connectionManager.sendTo(connectionId, data, reliable);
  }

  callRPC(name: string, ...args: unknown[]): void {
    this.rpcManager.callServer(name, ...args);
  }

  broadcastRPC(name: string, ...args: unknown[]): void {
    this.rpcManager.broadcast(name, ...args);
  }

  private onConnected(connection: any): void {
    this.logger.info(`Client connected: ${connection.id}`);

    const session = new NetworkSession(connection.id, connection);
    this.sessions.set(connection.id, session);

    this.emit("clientConnected", session);
  }

  private onDisconnected(connection: any): void {
    this.logger.info(`Client disconnected: ${connection.id}`);

    const session = this.sessions.get(connection.id);
    if (session) {
      session.destroy();
      this.sessions.delete(connection.id);
    }

    this.emit("clientDisconnected", connection.id);
  }

  private onData(connection: any, data: unknown): void {
    this.statistics.trackReceived(data);
    this.emit("data", connection.id, data);
  }

  tick(deltaTime: number): void {
    if (!this.running) {
      return;
    }

    this.currentTick++;
    this.connectionManager.tick(deltaTime);
    this.replicationManager.tick(deltaTime);
    this.interestManager.tick(deltaTime);
  }

  getTick(): number {
    return this.currentTick;
  }

  getConnectionCount(): number {
    return this.connectionManager.getConnectionCount();
  }

  getSession(connectionId: string): NetworkSession | undefined {
    return this.sessions.get(connectionId);
  }

  getStatistics(): NetworkStatistics {
    return this.statistics;
  }

  isRunning(): boolean {
    return this.running;
  }
}
