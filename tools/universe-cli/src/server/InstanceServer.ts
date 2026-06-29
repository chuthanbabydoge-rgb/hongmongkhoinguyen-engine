import { Server, ServerType } from "./Server.js";

export class InstanceServer extends Server {
  private instanceId: string;
  private maxInstances: number;
  private currentInstances: number;
  private autoScale: boolean;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    instanceId: string = "default",
    maxInstances: number = 10,
    autoScale: boolean = true
  ) {
    super(id, ServerType.Instance, host, port, maxPlayers, region);
    this.instanceId = instanceId;
    this.maxInstances = maxInstances;
    this.currentInstances = 0;
    this.autoScale = autoScale;
  }

  setInstanceId(instanceId: string): void {
    this.instanceId = instanceId;
  }

  getInstanceId(): string {
    return this.instanceId;
  }

  setMaxInstances(max: number): void {
    this.maxInstances = max;
  }

  getMaxInstances(): number {
    return this.maxInstances;
  }

  setAutoScale(enabled: boolean): void {
    this.autoScale = enabled;
  }

  isAutoScaleEnabled(): boolean {
    return this.autoScale;
  }

  canAddInstance(): boolean {
    return this.currentInstances < this.maxInstances;
  }

  incrementInstances(): void {
    if (this.canAddInstance()) {
      this.currentInstances++;
    }
  }

  decrementInstances(): void {
    if (this.currentInstances > 0) {
      this.currentInstances--;
    }
  }

  getCurrentInstances(): number {
    return this.currentInstances;
  }

  clone(): InstanceServer {
    const server = new InstanceServer(
      this.id,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.instanceId,
      this.maxInstances,
      this.autoScale
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    server.currentInstances = this.currentInstances;
    return server;
  }
}
