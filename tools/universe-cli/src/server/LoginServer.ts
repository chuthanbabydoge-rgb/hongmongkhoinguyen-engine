import { Server, ServerType } from "./Server.js";

export class LoginServer extends Server {
  private authRequired: boolean;
  private maxConcurrentLogins: number;
  private currentLogins: number;

  constructor(
    id: string,
    host: string,
    port: number,
    maxPlayers: number = 100,
    region: string = "us-east",
    authRequired: boolean = true,
    maxConcurrentLogins: number = 50
  ) {
    super(id, ServerType.Login, host, port, maxPlayers, region);
    this.authRequired = authRequired;
    this.maxConcurrentLogins = maxConcurrentLogins;
    this.currentLogins = 0;
  }

  setAuthRequired(required: boolean): void {
    this.authRequired = required;
  }

  isAuthRequired(): boolean {
    return this.authRequired;
  }

  setMaxConcurrentLogins(max: number): void {
    this.maxConcurrentLogins = max;
  }

  getMaxConcurrentLogins(): number {
    return this.maxConcurrentLogins;
  }

  canAcceptLogin(): boolean {
    return this.currentLogins < this.maxConcurrentLogins;
  }

  incrementLogins(): void {
    if (this.canAcceptLogin()) {
      this.currentLogins++;
    }
  }

  decrementLogins(): void {
    if (this.currentLogins > 0) {
      this.currentLogins--;
    }
  }

  getCurrentLogins(): number {
    return this.currentLogins;
  }

  clone(): LoginServer {
    const server = new LoginServer(
      this.id,
      this.host,
      this.port,
      this.maxPlayers,
      this.region,
      this.authRequired,
      this.maxConcurrentLogins
    );
    server.setStatus(this.status);
    server.playerCount = this.playerCount;
    server.currentLogins = this.currentLogins;
    return server;
  }
}
