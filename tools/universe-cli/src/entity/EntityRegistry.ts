import { Entity } from "./Entity.js";

export class EntityRegistry {
  private entities = new Map<string, Entity>();
  private entitiesByUUID = new Map<string, Entity>();

  register(entity: Entity): void {
    this.entities.set(entity.id, entity);
    this.entitiesByUUID.set(entity.uuid, entity);
  }

  unregister(entityId: string): void {
    const entity = this.entities.get(entityId);
    if (entity) {
      this.entitiesByUUID.delete(entity.uuid);
    }
    this.entities.delete(entityId);
  }

  find(entityId: string): Entity | undefined {
    return this.entities.get(entityId);
  }

  findByUUID(uuid: string): Entity | undefined {
    return this.entitiesByUUID.get(uuid);
  }

  list(): Entity[] {
    return Array.from(this.entities.values());
  }

  exists(entityId: string): boolean {
    return this.entities.has(entityId);
  }

  clear(): void {
    this.entities.clear();
    this.entitiesByUUID.clear();
  }
}
