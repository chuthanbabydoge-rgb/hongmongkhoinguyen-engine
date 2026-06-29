import { Connection } from "./Connection.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class NetworkSession {
  id: string;
  private connection: Connection;
  private authenticated = false;
  private logger: NetworkLogger;
  private createdAt: number;
  private lastActive: number;

  constructor(id: string, connection: Connection) {
    this.id = id;
    this.connection = connection;
    this.logger = new NetworkLogger();
    this.createdAt = Date.now();
    this.lastActive = Date.now();
  }

  authenticate(): void {
    this.authenticated = true;
    this.logger.info(`Session authenticated: ${this.id}`);
  }

  isAuthenticated(): boolean {
    return this.authenticated;
  }

  getConnection(): Connection {
    return this.connection;
  }

  updateActivity(): void {
    this.lastActive = Date.now();
  }

  getLastActive(): number {
    return this.lastActive;
  }

  getAge(): number {
    return Date.now() - this.createdAt;
  }

  send(data: unknown, reliable = false): void {
    this.connection.send(data, reliable);
  }

  destroy(): void {
    this.authenticated = false;
    this.logger.info(`Session destroyed: ${this.id}`);
  }
}
