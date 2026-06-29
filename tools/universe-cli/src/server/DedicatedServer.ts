import { Server, ServerType, ServerStatus } from "./Server.js";

export class DedicatedServer extends Server {
  private autoRestart: boolean;
  private restartDelay: number;

  constructor(
    id: string,
    type: ServerType,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    autoRestart: boolean = true,
    restartDelay: number = 5000
  ) {
    super(id, type, host, port, maxPlayers, region);
    this.autoRestart = autoRestart;
    this.restartDelay = restartDelay;
  }

  setAutoRestart(enabled: boolean): void {
    this.autoRestart = enabled;
  }

  isAutoRestartEnabled(): boolean {
    return this.autoRestart;
  }

  setRestartDelay(delay: number): void {
    this.restartDelay = delay;
  }

  getRestartDelay(): number {
    return this.restartDelay;
  }

  restart(): void {
    if (this.status === ServerStatus.Running) {
      this.stop();
      setTimeout(() => {
        this.start();
      }, this.restartDelay);
    }
  }

  clone(): DedicatedServer {
    const server = new DedicatedServer(
      this.id,
      this.type,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.autoRestart,
      this.restartDelay
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    return server;
  }
}
