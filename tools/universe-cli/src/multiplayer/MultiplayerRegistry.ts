import { Client } from "./Client.js";
import { Server } from "./Server.js";

export class MultiplayerRegistry {
  private static clients = new Map<string, Client>();
  private static servers = new Map<string, Server>();

  static registerClient(client: Client): void {
    MultiplayerRegistry.clients.set(client.id, client);
  }

  static unregisterClient(id: string): void {
    MultiplayerRegistry.clients.delete(id);
  }

  static getClient(id: string): Client | undefined {
    return MultiplayerRegistry.clients.get(id);
  }

  static getAllClients(): Client[] {
    return Array.from(MultiplayerRegistry.clients.values());
  }

  static registerServer(server: Server): void {
    MultiplayerRegistry.servers.set(server.id, server);
  }

  static unregisterServer(id: string): void {
    MultiplayerRegistry.servers.delete(id);
  }

  static getServer(id: string): Server | undefined {
    return MultiplayerRegistry.servers.get(id);
  }

  static getAllServers(): Server[] {
    return Array.from(MultiplayerRegistry.servers.values());
  }

  static clear(): void {
    MultiplayerRegistry.clients.clear();
    MultiplayerRegistry.servers.clear();
  }

  static getClientCount(): number {
    return MultiplayerRegistry.clients.size;
  }

  static getServerCount(): number {
    return MultiplayerRegistry.servers.size;
  }
}
