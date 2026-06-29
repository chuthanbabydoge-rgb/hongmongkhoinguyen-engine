export enum ClientState {
  Disconnected = "disconnected",
  Connecting = "connecting",
  Connected = "connected",
  Reconnecting = "reconnecting"
}

export class Client {
  id: string;
  host: string;
  port: number;
  state: ClientState;
  ping: number;

  constructor(
    id: string,
    host: string,
    port: number,
    state: ClientState = ClientState.Disconnected
  ) {
    this.id = id;
    this.host = host;
    this.port = port;
    this.state = state;
    this.ping = 0;
  }

  connect(): void {
    this.state = ClientState.Connecting;
  }

  disconnect(): void {
    this.state = ClientState.Disconnected;
  }

  setState(state: ClientState): void {
    this.state = state;
  }

  getState(): ClientState {
    return this.state;
  }

  setPing(ping: number): void {
    this.ping = ping;
  }

  getPing(): number {
    return this.ping;
  }

  isConnected(): boolean {
    return this.state === ClientState.Connected;
  }

  clone(): Client {
    const client = new Client(this.id, this.host, this.port, this.state);
    client.ping = this.ping;
    return client;
  }
}
