import { Entity } from "./Entity.js";

export interface EntityPrefab {
  id: string;
  name: string;
  rootEntity: Entity;
  isNested: boolean;
  parentPrefab?: string;
}

export class EntityPrefabManager {
  private prefabs = new Map<string, EntityPrefab>();

  createPrefab(id: string, name: string, rootEntity: Entity): EntityPrefab {
    const prefab: EntityPrefab = {
      id,
      name,
      rootEntity: JSON.parse(JSON.stringify(rootEntity)),
      isNested: false
    };
    this.prefabs.set(id, prefab);
    return prefab;
  }

  instantiate(prefabId: string): Entity | undefined {
    const prefab = this.prefabs.get(prefabId);
    return prefab ? JSON.parse(JSON.stringify(prefab.rootEntity)) : undefined;
  }

  override(prefabId: string, entity: Entity): boolean {
    const prefab = this.prefabs.get(prefabId);
    if (prefab) {
      prefab.rootEntity = JSON.parse(JSON.stringify(entity));
      return true;
    }
    return false;
  }

  apply(prefabId: string, entity: Entity): boolean {
    const prefab = this.prefabs.get(prefabId);
    if (prefab) {
      const cloned = JSON.parse(JSON.stringify(prefab.rootEntity));
      entity.transform = cloned.transform;
      entity.components = cloned.components;
      return true;
    }
    return false;
  }

  revert(prefabId: string, entity: Entity): boolean {
    return this.apply(prefabId, entity);
  }

  createNestedPrefab(id: string, name: string, rootEntity: Entity, parentPrefabId: string): EntityPrefab {
    const prefab: EntityPrefab = {
      id,
      name,
      rootEntity: JSON.parse(JSON.stringify(rootEntity)),
      isNested: true,
      parentPrefab: parentPrefabId
    };
    this.prefabs.set(id, prefab);
    return prefab;
  }

  get(prefabId: string): EntityPrefab | undefined {
    return this.prefabs.get(prefabId);
  }

  list(): EntityPrefab[] {
    return Array.from(this.prefabs.values());
  }

  remove(prefabId: string): void {
    this.prefabs.delete(prefabId);
  }
}
