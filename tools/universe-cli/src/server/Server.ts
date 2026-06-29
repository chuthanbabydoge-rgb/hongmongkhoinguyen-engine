export enum ServerType {
  Login = "login",
  Gateway = "gateway",
  World = "world",
  Zone = "zone",
  Instance = "instance",
  Match = "match"
}

export enum ServerStatus {
  Starting = "starting",
  Running = "running",
  Stopping = "stopping",
  Stopped = "stopped",
  Error = "error"
}

export class Server {
  id: string;
  type: ServerType;
  host: string;
  port: number;
  status: ServerStatus;
  playerCount: number;
  maxPlayers: number;
  region: string;

  constructor(
    id: string,
    type: ServerType,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east"
  ) {
    this.id = id;
    this.type = type;
    this.host = host;
    this.port = port;
    this.status = ServerStatus.Stopped;
    this.playerCount = 0;
    this.maxPlayers = maxPlayers;
    this.region = region;
  }

  start(): void {
    this.status = ServerStatus.Starting;
  }

  stop(): void {
    this.status = ServerStatus.Stopping;
  }

  setStatus(status: ServerStatus): void {
    this.status = status;
  }

  getStatus(): ServerStatus {
    return this.status;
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

  getMaxPlayers(): number {
    return this.maxPlayers;
  }

  isFull(): boolean {
    return this.playerCount >= this.maxPlayers;
  }

  clone(): Server {
    const server = new Server(this.id, this.type, this.host, this.port, this.maxPlayers, this.region);
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    return server;
  }
}
