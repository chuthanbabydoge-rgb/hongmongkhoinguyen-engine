import { Server, ServerType } from "./Server.js";

export class ZoneServer extends Server {
  private zoneId: string;
  private worldId: string;
  private maxEntities: number;
  private currentEntities: number;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    zoneId: string = "default",
    worldId: string = "default",
    maxEntities: number = 1000
  ) {
    super(id, ServerType.Zone, host, port, maxPlayers, region);
    this.zoneId = zoneId;
    this.worldId = worldId;
    this.maxEntities = maxEntities;
    this.currentEntities = 0;
  }

  setZoneId(zoneId: string): void {
    this.zoneId = zoneId;
  }

  getZoneId(): string {
    return this.zoneId;
  }

  setWorldId(worldId: string): void {
    this.worldId = worldId;
  }

  getWorldId(): string {
    return this.worldId;
  }

  setMaxEntities(max: number): void {
    this.maxEntities = max;
  }

  getMaxEntities(): number {
    return this.maxEntities;
  }

  canAddEntity(): boolean {
    return this.currentEntities < this.maxEntities;
  }

  incrementEntities(): void {
    if (this.canAddEntity()) {
      this.currentEntities++;
    }
  }

  decrementEntities(): void {
    if (this.currentEntities > 0) {
      this.currentEntities--;
    }
  }

  getCurrentEntities(): number {
    return this.currentEntities;
  }

  clone(): ZoneServer {
    const server = new ZoneServer(
      this.id,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.zoneId,
      this.worldId,
      this.maxEntities
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    server.currentEntities = this.currentEntities;
    return server;
  }
}
