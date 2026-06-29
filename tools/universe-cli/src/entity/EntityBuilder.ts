import { Entity, EntityMetadata, Transform, EntityType, EntityLayer, EntityTag } from "./Entity.js";
import { EntityManifest } from "./EntityManifest.js";

export class EntityBuilder {
  private metadata: Partial<EntityMetadata> = {};
  private transform: Partial<Transform> = {};
  private components: any[] = [];
  private customData: Record<string, unknown> = {};

  setId(id: string): EntityBuilder {
    this.metadata.id = id;
    return this;
  }

  setUUID(uuid: string): EntityBuilder {
    this.metadata.uuid = uuid;
    return this;
  }

  setName(name: string): EntityBuilder {
    this.metadata.name = name;
    return this;
  }

  setDisplayName(displayName: string): EntityBuilder {
    this.metadata.displayName = displayName;
    return this;
  }

  setType(type: EntityType): EntityBuilder {
    this.metadata.type = type;
    return this;
  }

  setEnabled(enabled: boolean): EntityBuilder {
    this.metadata.enabled = enabled;
    return this;
  }

  setActive(active: boolean): EntityBuilder {
    this.metadata.active = active;
    return this;
  }

  setLayer(layer: EntityLayer): EntityBuilder {
    this.metadata.layer = layer;
    return this;
  }

  setTags(tags: EntityTag[]): EntityBuilder {
    this.metadata.tags = tags;
    return this;
  }

  setTransform(transform: Transform): EntityBuilder {
    this.transform = transform;
    return this;
  }

  addComponent(component: any): EntityBuilder {
    this.components.push(component);
    return this;
  }

  setCustomData(key: string, value: unknown): EntityBuilder {
    this.customData[key] = value;
    return this;
  }

  createEmptyEntity(): Entity {
    const now = new Date().toISOString();
    
    return {
      id: this.metadata.id ?? "untitled",
      uuid: this.metadata.uuid ?? "",
      name: this.metadata.name ?? "Untitled Entity",
      displayName: this.metadata.displayName ?? "Untitled Entity",
      type: this.metadata.type ?? "custom",
      enabled: this.metadata.enabled ?? true,
      active: this.metadata.active ?? true,
      layer: this.metadata.layer ?? "default",
      tags: this.metadata.tags ?? [],
      createdAt: now,
      updatedAt: now,
      metadata: this.customData,
      components: this.components,
      children: [],
      parent: null,
      transform: this.transform as Transform,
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

  createFromTemplate(template: EntityManifest): Entity {
    const now = new Date().toISOString();
    
    return {
      id: template.id,
      uuid: template.uuid,
      name: template.name,
      displayName: template.displayName,
      type: template.type as any,
      enabled: template.enabled,
      active: template.active,
      layer: template.layer as any,
      tags: template.tags as any[],
      createdAt: now,
      updatedAt: now,
      metadata: template.metadata ?? {},
      components: [],
      children: [],
      parent: null,
      transform: template.transform,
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

  cloneEntity(entity: Entity): Entity {
    const now = new Date().toISOString();
    
    return {
      ...entity,
      id: `${entity.id}_clone`,
      uuid: "",
      name: `${entity.name} (Clone)`,
      displayName: `${entity.displayName} (Clone)`,
      createdAt: now,
      updatedAt: now,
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
