import { Server } from "./Server.js";

export class ServerRegistry {
  private static servers = new Map<string, Server>();

  static registerServer(server: Server): void {
    ServerRegistry.servers.set(server.id, server);
  }

  static unregisterServer(id: string): void {
    ServerRegistry.servers.delete(id);
  }

  static getServer(id: string): Server | undefined {
    return ServerRegistry.servers.get(id);
  }

  static getAllServers(): Server[] {
    return Array.from(ServerRegistry.servers.values());
  }

  static clear(): void {
    ServerRegistry.servers.clear();
  }

  static getServerCount(): number {
    return ServerRegistry.servers.size;
  }
}
