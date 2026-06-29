import { EventEmitter } from "events";
import { Transport } from "./Transport.js";
import { Connection } from "./Connection.js";
import { NetworkSettings } from "./NetworkSettings.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class ConnectionManager extends EventEmitter {
  private transport: Transport;
  private settings: NetworkSettings;
  private connections = new Map<string, Connection>();
  private logger: NetworkLogger;
  private running = false;

  constructor(transport: Transport, settings: NetworkSettings) {
    super();
    this.transport = transport;
    this.settings = settings;
    this.logger = new NetworkLogger();

    this.transport.on("connection", (connection) => this.onConnection(connection));
  }

  async start(port: number): Promise<void> {
    if (this.running) {
      throw new Error("ConnectionManager already running");
    }

    this.logger.info(`Starting ConnectionManager on port ${port}`);
    await this.transport.listen(port);
    this.running = true;
  }

  async stop(): Promise<void> {
    if (!this.running) {
      return;
    }

    this.logger.info("Stopping ConnectionManager");

    for (const connection of this.connections.values()) {
      await connection.disconnect();
    }

    this.connections.clear();
    await this.transport.disconnect();
    this.running = false;
  }

  private onConnection(connection: any): void {
    this.logger.info(`New connection: ${connection.id}`);
    this.connections.set(connection.id, connection);

    connection.on("connected", () => {
      this.emit("connected", connection);
    });

    connection.on("disconnected", () => {
      this.onDisconnected(connection);
    });

    connection.on("data", (data: unknown) => {
      this.emit("data", connection, data);
    });

    connection.on("error", (error: unknown) => {
      this.emit("error", connection, error);
    });
  }

  private onDisconnected(connection: Connection): void {
    this.logger.info(`Connection disconnected: ${connection.id}`);
    this.connections.delete(connection.id);
    this.emit("disconnected", connection);
  }

  getConnection(id: string): Connection | undefined {
    return this.connections.get(id);
  }

  getConnections(): Connection[] {
    return Array.from(this.connections.values());
  }

  getConnectionCount(): number {
    return this.connections.size;
  }

  sendTo(id: string, data: unknown, reliable = false): void {
    const connection = this.connections.get(id);
    if (connection) {
      connection.send(data, reliable);
    }
  }

  broadcast(data: unknown, reliable = false): void {
    for (const connection of this.connections.values()) {
      connection.send(data, reliable);
    }
  }

  tick(deltaTime: number): void {
    for (const connection of this.connections.values()) {
      connection.tick(deltaTime);
    }
  }

  isRunning(): boolean {
    return this.running;
  }
}
