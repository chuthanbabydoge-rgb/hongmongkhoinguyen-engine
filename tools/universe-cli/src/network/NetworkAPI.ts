import { NetworkConfig, NetworkMode, NetworkRole, NetworkState } from "./Network.js";

export interface NetworkAPI {
  initialize(config: NetworkConfig): Promise<void>;
  shutdown(): Promise<void>;
  connect(host: string, port: number): Promise<void>;
  disconnect(): Promise<void>;
  startServer(port: number): Promise<void>;
  stopServer(): Promise<void>;
  send(data: unknown, reliable?: boolean): void;
  broadcast(data: unknown, reliable?: boolean): void;
  on(event: string, callback: (...args: unknown[]) => void): void;
  off(event: string, callback?: (...args: unknown[]) => void): void;
  getState(): NetworkState;
  getMode(): NetworkMode;
  getRole(): NetworkRole;
  getLatency(): number;
  getTickRate(): number;
}
