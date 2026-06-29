import { Client, ClientState } from "./Client.js";
import { Server, ServerState } from "./Server.js";

export class Host {
  private client: Client;
  private server: Server;

  constructor(client: Client, server: Server) {
    this.client = client;
    this.server = server;
  }

  getClient(): Client {
    return this.client;
  }

  getServer(): Server {
    return this.server;
  }

  start(): void {
    this.server.start();
    this.server.setState(ServerState.Running);
    this.client.connect();
    this.client.setState(ClientState.Connected);
  }

  stop(): void {
    this.server.stop();
    this.server.setState(ServerState.Stopped);
    this.client.disconnect();
    this.client.setState(ClientState.Disconnected);
  }

  isRunning(): boolean {
    return this.server.getState() === ServerState.Running && 
           this.client.getState() === ClientState.Connected;
  }

  clone(): Host {
    return new Host(this.client.clone(), this.server.clone());
  }
}
