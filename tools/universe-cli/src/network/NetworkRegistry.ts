import { NetworkEntity } from "./NetworkEntity.js";
import { NetworkComponent } from "./NetworkComponent.js";
import { Connection } from "./Connection.js";

export class NetworkRegistry {
  private static entities = new Map<string, NetworkEntity>();
  private static components = new Map<string, NetworkComponent>();
  private static connections = new Map<string, Connection>();

  static registerEntity(entity: NetworkEntity): void {
    NetworkRegistry.entities.set(entity.id, entity);
  }

  static unregisterEntity(id: string): void {
    NetworkRegistry.entities.delete(id);
  }

  static getEntity(id: string): NetworkEntity | undefined {
    return NetworkRegistry.entities.get(id);
  }

  static getEntities(): NetworkEntity[] {
    return Array.from(NetworkRegistry.entities.values());
  }

  static registerComponent(component: NetworkComponent): void {
    NetworkRegistry.components.set(component.id, component);
  }

  static unregisterComponent(id: string): void {
    NetworkRegistry.components.delete(id);
  }

  static getComponent(id: string): NetworkComponent | undefined {
    return NetworkRegistry.components.get(id);
  }

  static getComponents(): NetworkComponent[] {
    return Array.from(NetworkRegistry.components.values());
  }

  static registerConnection(connection: Connection): void {
    NetworkRegistry.connections.set(connection.id, connection);
  }

  static unregisterConnection(id: string): void {
    NetworkRegistry.connections.delete(id);
  }

  static getConnection(id: string): Connection | undefined {
    return NetworkRegistry.connections.get(id);
  }

  static getConnections(): Connection[] {
    return Array.from(NetworkRegistry.connections.values());
  }

  static clear(): void {
    NetworkRegistry.entities.clear();
    NetworkRegistry.components.clear();
    NetworkRegistry.connections.clear();
  }
}
