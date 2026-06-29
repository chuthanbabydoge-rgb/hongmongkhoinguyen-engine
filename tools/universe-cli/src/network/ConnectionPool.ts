import { Connection } from "./Connection.js";

export class ConnectionPool {
  private connections: Map<string, Connection> = new Map();
  private maxConnections: number;
  private enabled: boolean;

  constructor(maxConnections: number = 100) {
    this.maxConnections = maxConnections;
    this.enabled = true;
  }

  add(connection: Connection): boolean {
    if (!this.enabled || this.connections.size >= this.maxConnections) {
      return false;
    }
    this.connections.set(connection.id, connection);
    return true;
  }

  remove(id: string): boolean {
    return this.connections.delete(id);
  }

  get(id: string): Connection | undefined {
    return this.connections.get(id);
  }

  getAll(): Connection[] {
    return Array.from(this.connections.values());
  }

  getCount(): number {
    return this.connections.size;
  }

  clear(): void {
    this.connections.clear();
  }

  setMaxConnections(max: number): void {
    this.maxConnections = max;
  }

  getMaxConnections(): number {
    return this.maxConnections;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): ConnectionPool {
    const pool = new ConnectionPool(this.maxConnections);
    pool.enabled = this.enabled;
    return pool;
  }
}
