import { Server, ServerType } from "./Server.js";

export class WorldServer extends Server {
  private worldId: string;
  private maxZones: number;
  private currentZones: number;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    worldId: string = "default",
    maxZones: number = 10
  ) {
    super(id, ServerType.World, host, port, maxPlayers, region);
    this.worldId = worldId;
    this.maxZones = maxZones;
    this.currentZones = 0;
  }

  setWorldId(worldId: string): void {
    this.worldId = worldId;
  }

  getWorldId(): string {
    return this.worldId;
  }

  setMaxZones(max: number): void {
    this.maxZones = max;
  }

  getMaxZones(): number {
    return this.maxZones;
  }

  canAddZone(): boolean {
    return this.currentZones < this.maxZones;
  }

  incrementZones(): void {
    if (this.canAddZone()) {
      this.currentZones++;
    }
  }

  decrementZones(): void {
    if (this.currentZones > 0) {
      this.currentZones--;
    }
  }

  getCurrentZones(): number {
    return this.currentZones;
  }

  clone(): WorldServer {
    const server = new WorldServer(
      this.id,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.worldId,
      this.maxZones
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    server.currentZones = this.currentZones;
    return server;
  }
}
