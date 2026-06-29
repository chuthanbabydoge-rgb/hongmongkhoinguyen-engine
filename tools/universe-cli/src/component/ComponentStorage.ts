import { Component } from "./Component.js";

export class ComponentStorage {
  private entityComponents = new Map<string, Map<string, Component>>();

  attach(entityId: string, component: Component): void {
    if (!this.entityComponents.has(entityId)) {
      this.entityComponents.set(entityId, new Map());
    }
    this.entityComponents.get(entityId)!.set(component.id, component);
  }

  detach(entityId: string, componentId: string): Component | undefined {
    const entityMap = this.entityComponents.get(entityId);
    if (entityMap) {
      const component = entityMap.get(componentId);
      entityMap.delete(componentId);
      if (entityMap.size === 0) {
        this.entityComponents.delete(entityId);
      }
      return component;
    }
    return undefined;
  }

  get(entityId: string, componentId: string): Component | undefined {
    return this.entityComponents.get(entityId)?.get(componentId);
  }

  findByEntity(entityId: string): Component[] {
    const entityMap = this.entityComponents.get(entityId);
    return entityMap ? Array.from(entityMap.values()) : [];
  }

  hasComponent(entityId: string, componentId: string): boolean {
    return this.entityComponents.get(entityId)?.has(componentId) ?? false;
  }

  removeEntity(entityId: string): void {
    this.entityComponents.delete(entityId);
  }

  clear(): void {
    this.entityComponents.clear();
  }
}
