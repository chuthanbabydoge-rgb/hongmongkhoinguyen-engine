export enum ServerState {
  Stopped = "stopped",
  Starting = "starting",
  Running = "running",
  Stopping = "stopping"
}

export class Server {
  id: string;
  host: string;
  port: number;
  state: ServerState;
  playerCount: number;
  maxPlayers: number;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    state: ServerState = ServerState.Stopped
  ) {
    this.id = id;
    this.host = host;
    this.port = port;
    this.state = state;
    this.playerCount = 0;
    this.maxPlayers = maxPlayers;
  }

  start(): void {
    this.state = ServerState.Starting;
  }

  stop(): void {
    this.state = ServerState.Stopping;
  }

  setState(state: ServerState): void {
    this.state = state;
  }

  getState(): ServerState {
    return this.state;
  }

  addPlayer(): void {
    if (this.playerCount < this.maxPlayers) {
      this.playerCount++;
    }
  }

  removePlayer(): void {
    if (this.playerCount > 0) {
      this.playerCount--;
    }
  }

  getPlayerCount(): number {
    return this.playerCount;
  }

  isFull(): boolean {
    return this.playerCount >= this.maxPlayers;
  }

  clone(): Server {
    const server = new Server(this.id, this.host, this.port, this.maxPlayers, this.state);
    server.playerCount = this.playerCount;
    return server;
  }
}
