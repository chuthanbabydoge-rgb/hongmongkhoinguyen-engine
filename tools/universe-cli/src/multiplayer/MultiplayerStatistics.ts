export class MultiplayerStatistics {
  private totalClients = 0;
  private totalServers = 0;
  private activeConnections = 0;
  private totalRPCs = 0;
  private totalPredictions = 0;
  private totalRollbacks = 0;

  incrementTotalClients(): void {
    this.totalClients++;
  }

  getTotalClients(): number {
    return this.totalClients;
  }

  incrementTotalServers(): void {
    this.totalServers++;
  }

  getTotalServers(): number {
    return this.totalServers;
  }

  incrementActiveConnections(): void {
    this.activeConnections++;
  }

  decrementActiveConnections(): void {
    this.activeConnections--;
  }

  getActiveConnections(): number {
    return this.activeConnections;
  }

  incrementTotalRPCs(): void {
    this.totalRPCs++;
  }

  getTotalRPCs(): number {
    return this.totalRPCs;
  }

  incrementTotalPredictions(): void {
    this.totalPredictions++;
  }

  getTotalPredictions(): number {
    return this.totalPredictions;
  }

  incrementTotalRollbacks(): void {
    this.totalRollbacks++;
  }

  getTotalRollbacks(): number {
    return this.totalRollbacks;
  }

  reset(): void {
    this.totalClients = 0;
    this.totalServers = 0;
    this.activeConnections = 0;
    this.totalRPCs = 0;
    this.totalPredictions = 0;
    this.totalRollbacks = 0;
  }
}
