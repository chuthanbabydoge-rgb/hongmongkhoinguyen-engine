import { Server, ServerType } from "./Server.js";

export class MatchServer extends Server {
  private maxMatches: number;
  private currentMatches: number;
  private matchmakingEnabled: boolean;
  private maxMatchDuration: number;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    maxMatches: number = 50,
    matchmakingEnabled: boolean = true,
    maxMatchDuration: number = 3600
  ) {
    super(id, ServerType.Match, host, port, maxPlayers, region);
    this.maxMatches = maxMatches;
    this.currentMatches = 0;
    this.matchmakingEnabled = matchmakingEnabled;
    this.maxMatchDuration = maxMatchDuration;
  }

  setMaxMatches(max: number): void {
    this.maxMatches = max;
  }

  getMaxMatches(): number {
    return this.maxMatches;
  }

  setMatchmakingEnabled(enabled: boolean): void {
    this.matchmakingEnabled = enabled;
  }

  isMatchmakingEnabled(): boolean {
    return this.matchmakingEnabled;
  }

  setMaxMatchDuration(duration: number): void {
    this.maxMatchDuration = duration;
  }

  getMaxMatchDuration(): number {
    return this.maxMatchDuration;
  }

  canCreateMatch(): boolean {
    return this.currentMatches < this.maxMatches;
  }

  incrementMatches(): void {
    if (this.canCreateMatch()) {
      this.currentMatches++;
    }
  }

  decrementMatches(): void {
    if (this.currentMatches > 0) {
      this.currentMatches--;
    }
  }

  getCurrentMatches(): number {
    return this.currentMatches;
  }

  clone(): MatchServer {
    const server = new MatchServer(
      this.id,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.maxMatches,
      this.matchmakingEnabled,
      this.maxMatchDuration
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    server.currentMatches = this.currentMatches;
    return server;
  }
}
