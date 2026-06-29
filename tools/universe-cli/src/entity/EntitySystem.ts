import { Entity } from "./Entity.js";

export class EntitySystem {
  private entities = new Set<Entity>();

  addEntity(entity: Entity): void {
    this.entities.add(entity);
  }

  removeEntity(entity: Entity): void {
    this.entities.delete(entity);
  }

  getEntities(): Entity[] {
    return Array.from(this.entities);
  }

  update(deltaTime: number): void {
    for (const entity of this.entities) {
      if (entity.active && entity.enabled) {
        for (const component of entity.components) {
          if (component.enabled) {
            component.update(deltaTime);
          }
        }
      }
    }
  }

  init(): void {
    for (const entity of this.entities) {
      for (const component of entity.components) {
        component.init();
      }
    }
  }

  destroy(): void {
    for (const entity of this.entities) {
      for (const component of entity.components) {
        component.destroy();
      }
    }
    this.entities.clear();
  }
}
