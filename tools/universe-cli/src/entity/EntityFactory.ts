import { Entity, EntityMetadata, Transform, EntityType, EntityLayer, EntityTag } from "./Entity.js";
import { generateUUID } from "./Entity.js";

export class EntityFactory {
  static createEmpty(name: string, displayName: string, type: EntityType = "custom"): Entity {
    const now = new Date().toISOString();
    
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      uuid: generateUUID(),
      name,
      displayName,
      type,
      enabled: true,
      active: true,
      layer: "default",
      tags: [],
      createdAt: now,
      updatedAt: now,
      metadata: {},
      components: [],
      children: [],
      parent: null,
      transform: {
        position: { x: 0, y: 0, z: 0 },
        rotation: { x: 0, y: 0, z: 0, w: 1 },
        scale: { x: 1, y: 1, z: 1 }
      },
      validate(): boolean {
        return !!this.id && !!this.uuid && !!this.name && !!this.displayName;
      },
      async save(): Promise<boolean> {
        return true;
      },
      async load(): Promise<boolean> {
        return true;
      }
    };
  }

  static createFromMetadata(metadata: EntityMetadata, transform: Transform): Entity {
    const now = new Date().toISOString();
    
    return {
      ...metadata,
      createdAt: now,
      updatedAt: now,
      metadata: {},
      components: [],
      children: [],
      parent: null,
      transform,
      validate(): boolean {
        return !!this.id && !!this.uuid && !!this.name && !!this.displayName;
      },
      async save(): Promise<boolean> {
        return true;
      },
      async load(): Promise<boolean> {
        return true;
      }
    };
  }
}
