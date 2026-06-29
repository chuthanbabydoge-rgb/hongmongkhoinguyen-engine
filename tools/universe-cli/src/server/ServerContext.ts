export class ServerContext {
  private maxPlayers = 100;
  private tickRate = 30;
  private region = "us-east";
  private enablePersistence = true;
  private enableClustering = false;

  setMaxPlayers(max: number): void {
    this.maxPlayers = max;
  }

  getMaxPlayers(): number {
    return this.maxPlayers;
  }

  setTickRate(rate: number): void {
    this.tickRate = rate;
  }

  getTickRate(): number {
    return this.tickRate;
  }

  setRegion(region: string): void {
    this.region = region;
  }

  getRegion(): string {
    return this.region;
  }

  setPersistenceEnabled(enabled: boolean): void {
    this.enablePersistence = enabled;
  }

  isPersistenceEnabled(): boolean {
    return this.enablePersistence;
  }

  setClusteringEnabled(enabled: boolean): void {
    this.enableClustering = enabled;
  }

  isClusteringEnabled(): boolean {
    return this.enableClustering;
  }

  clone(): ServerContext {
    const context = new ServerContext();
    context.setMaxPlayers(this.maxPlayers);
    context.setTickRate(this.tickRate);
    context.setRegion(this.region);
    context.setPersistenceEnabled(this.enablePersistence);
    context.setClusteringEnabled(this.enableClustering);
    return context;
  }
}
