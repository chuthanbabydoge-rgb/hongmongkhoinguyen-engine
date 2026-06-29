import { Server, ServerType } from "./Server.js";

export class GatewayServer extends Server {
  private maxConnections: number;
  private currentConnections: number;
  private loadBalancingEnabled: boolean;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    maxConnections: number = 1000,
    loadBalancingEnabled: boolean = true
  ) {
    super(id, ServerType.Gateway, host, port, maxPlayers, region);
    this.maxConnections = maxConnections;
    this.currentConnections = 0;
    this.loadBalancingEnabled = loadBalancingEnabled;
  }

  setMaxConnections(max: number): void {
    this.maxConnections = max;
  }

  getMaxConnections(): number {
    return this.maxConnections;
  }

  setLoadBalancingEnabled(enabled: boolean): void {
    this.loadBalancingEnabled = enabled;
  }

  isLoadBalancingEnabled(): boolean {
    return this.loadBalancingEnabled;
  }

  canAcceptConnection(): boolean {
    return this.currentConnections < this.maxConnections;
  }

  incrementConnections(): void {
    if (this.canAcceptConnection()) {
      this.currentConnections++;
    }
  }

  decrementConnections(): void {
    if (this.currentConnections > 0) {
      this.currentConnections--;
    }
  }

  getCurrentConnections(): number {
    return this.currentConnections;
  }

  clone(): GatewayServer {
    const server = new GatewayServer(
      this.id,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.maxConnections,
      this.loadBalancingEnabled
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    server.currentConnections = this.currentConnections;
    return server;
  }
}
