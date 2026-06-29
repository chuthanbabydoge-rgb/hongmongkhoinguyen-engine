import { EntityLayer } from "./Entity.js";

export class EntityLayerManager {
  private layers = new Map<string, EntityLayer>();

  setLayer(entityId: string, layer: EntityLayer): void {
    this.layers.set(entityId, layer);
  }

  getLayer(entityId: string): EntityLayer | undefined {
    return this.layers.get(entityId);
  }

  findEntitiesByLayer(layer: EntityLayer): string[] {
    const result: string[] = [];
    for (const [entityId, entityLayer] of this.layers.entries()) {
      if (entityLayer === layer) {
        result.push(entityId);
      }
    }
    return result;
  }

  removeEntity(entityId: string): void {
    this.layers.delete(entityId);
  }

  clearAll(): void {
    this.layers.clear();
  }
}
