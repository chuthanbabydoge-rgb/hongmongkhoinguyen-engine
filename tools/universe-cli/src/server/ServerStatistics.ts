export class ServerStatistics {
  private totalServers = 0;
  private activeServers = 0;
  private totalPlayers = 0;
  private totalConnections = 0;
  private uptime = 0;
  private memoryUsage = 0;
  private cpuUsage = 0;

  incrementTotalServers(): void {
    this.totalServers++;
  }

  getTotalServers(): number {
    return this.totalServers;
  }

  incrementActiveServers(): void {
    this.activeServers++;
  }

  decrementActiveServers(): void {
    this.activeServers--;
  }

  getActiveServers(): number {
    return this.activeServers;
  }

  addTotalPlayers(count: number): void {
    this.totalPlayers += count;
  }

  getTotalPlayers(): number {
    return this.totalPlayers;
  }

  incrementTotalConnections(): void {
    this.totalConnections++;
  }

  getTotalConnections(): number {
    return this.totalConnections;
  }

  setUptime(uptime: number): void {
    this.uptime = uptime;
  }

  getUptime(): number {
    return this.uptime;
  }

  setMemoryUsage(usage: number): void {
    this.memoryUsage = usage;
  }

  getMemoryUsage(): number {
    return this.memoryUsage;
  }

  setCpuUsage(usage: number): void {
    this.cpuUsage = usage;
  }

  getCpuUsage(): number {
    return this.cpuUsage;
  }

  reset(): void {
    this.totalServers = 0;
    this.activeServers = 0;
    this.totalPlayers = 0;
    this.totalConnections = 0;
    this.uptime = 0;
    this.memoryUsage = 0;
    this.cpuUsage = 0;
  }
}
