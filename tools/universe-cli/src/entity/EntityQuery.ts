import { Entity, EntityTag, EntityLayer } from "./Entity.js";

export class EntityQuery {
  constructor(private readonly entities: Entity[]) {}

  find(id: string): Entity | undefined {
    return this.entities.find((e) => e.id === id);
  }

  findByName(name: string): Entity | undefined {
    return this.entities.find((e) => e.name === name);
  }

  findByTag(tag: EntityTag): Entity[] {
    return this.entities.filter((e) => e.tags.includes(tag));
  }

  findByLayer(layer: EntityLayer): Entity[] {
    return this.entities.filter((e) => e.layer === layer);
  }

  findByComponent(componentType: string): Entity[] {
    return this.entities.filter((e) => e.components.some((c) => c.type === componentType));
  }

  query(predicate: (entity: Entity) => boolean): Entity[] {
    return this.entities.filter(predicate);
  }

  all(): Entity[] {
    return [...this.entities];
  }

  active(): Entity[] {
    return this.entities.filter((e) => e.active && e.enabled);
  }

  inactive(): Entity[] {
    return this.entities.filter((e) => !e.active || !e.enabled);
  }
}
