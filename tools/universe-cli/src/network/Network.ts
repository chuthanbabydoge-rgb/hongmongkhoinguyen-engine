export enum NetworkMode {
  SinglePlayer = "single-player",
  Multiplayer = "multiplayer",
  ListenServer = "listen-server",
  DedicatedServer = "dedicated-server",
  MMOServer = "mmo-server"
}

export enum NetworkRole {
  None = "none",
  Host = "host",
  Client = "client",
  Server = "server"
}

export enum NetworkState {
  Disconnected = "disconnected",
  Connecting = "connecting",
  Connected = "connected",
  Disconnecting = "disconnecting",
  Error = "error"
}

export interface NetworkConfig {
  mode: NetworkMode;
  role: NetworkRole;
  port?: number;
  host?: string;
  maxConnections?: number;
  tickRate?: number;
  snapshotRate?: number;
  enablePrediction?: boolean;
  enableInterpolation?: boolean;
  enableRollback?: boolean;
  enableCompression?: boolean;
  enableEncryption?: boolean;
}
