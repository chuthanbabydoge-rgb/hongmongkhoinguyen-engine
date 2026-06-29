import { Server, ServerStatus } from "./Server.js";

export class ServerNode {
  id: string;
  server: Server;
  region: string;
  load: number;
  available: boolean;

  constructor(
    id: string,
    server: Server,
    region: string = "us-east",
    load: number = 0,
    available: boolean = true
  ) {
    this.id = id;
    this.server = server;
    this.region = region;
    this.load = load;
    this.available = available;
  }

  setLoad(load: number): void {
    this.load = load;
  }

  getLoad(): number {
    return this.load;
  }

  setAvailable(available: boolean): void {
    this.available = available;
  }

  isAvailable(): boolean {
    return this.available;
  }

  setRegion(region: string): void {
    this.region = region;
  }

  getRegion(): string {
    return this.region;
  }

  isHealthy(): boolean {
    return this.available && this.server.status === ServerStatus.Running;
  }

  clone(): ServerNode {
    return new ServerNode(
      this.id,
      this.server.clone(),
      this.region,
      this.load,
      this.available
    );
  }
}
