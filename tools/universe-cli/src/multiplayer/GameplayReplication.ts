export class GameplayReplication {
  private entities = new Map<string, any>();
  private components = new Map<string, Map<string, any>>();
  private enabled: boolean;

  constructor(enabled: boolean = true) {
    this.enabled = enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  addEntity(entityId: string, data: any): void {
    if (!this.enabled) {
      return;
    }
    this.entities.set(entityId, { ...data });
  }

  getEntity(entityId: string): any | undefined {
    const entity = this.entities.get(entityId);
    return entity ? { ...entity } : undefined;
  }

  removeEntity(entityId: string): void {
    this.entities.delete(entityId);
    this.components.delete(entityId);
  }

  addComponent(entityId: string, componentId: string, data: any): void {
    if (!this.enabled) {
      return;
    }
    if (!this.components.has(entityId)) {
      this.components.set(entityId, new Map());
    }
    this.components.get(entityId)!.set(componentId, { ...data });
  }

  getComponent(entityId: string, componentId: string): any | undefined {
    const entityComponents = this.components.get(entityId);
    if (!entityComponents) {
      return undefined;
    }
    const component = entityComponents.get(componentId);
    return component ? { ...component } : undefined;
  }

  removeComponent(entityId: string, componentId: string): void {
    const entityComponents = this.components.get(entityId);
    if (entityComponents) {
      entityComponents.delete(componentId);
    }
  }

  getEntityCount(): number {
    return this.entities.size;
  }

  clear(): void {
    this.entities.clear();
    this.components.clear();
  }
}
