export interface ECSArchetype {
  id: string;
  componentTypes: string[];
}

export class ECSChunk {
  archetype: ECSArchetype;
  entities: unknown[];
  components: Map<string, unknown[]>;

  constructor(archetype: ECSArchetype) {
    this.archetype = archetype;
    this.entities = [];
    this.components = new Map();
    for (const type of archetype.componentTypes) {
      this.components.set(type, []);
    }
  }

  addEntity(entity: unknown, components: Map<string, unknown>): void {
    this.entities.push(entity);
    for (const [type, component] of components.entries()) {
      const list = this.components.get(type);
      if (list) {
        list.push(component);
      }
    }
  }

  removeEntity(entityId: string): void {
    const index = this.entities.findIndex((e: any) => e.id === entityId);
    if (index !== -1) {
      this.entities.splice(index, 1);
      for (const list of this.components.values()) {
        list.splice(index, 1);
      }
    }
  }

  getEntityCount(): number {
    return this.entities.length;
  }

  getComponentArray(componentType: string): unknown[] {
    return this.components.get(componentType) ?? [];
  }
}

export class ECSChunkManager {
  private chunks = new Map<string, ECSChunk>();
  private archetypes = new Map<string, ECSArchetype>();

  createArchetype(componentTypes: string[]): ECSArchetype {
    const id = componentTypes.sort().join("|");
    const archetype: ECSArchetype = {
      id,
      componentTypes
    };
    this.archetypes.set(id, archetype);
    return archetype;
  }

  getArchetype(componentTypes: string[]): ECSArchetype | undefined {
    const id = componentTypes.sort().join("|");
    return this.archetypes.get(id);
  }

  createChunk(archetype: ECSArchetype): ECSChunk {
    const chunk = new ECSChunk(archetype);
    this.chunks.set(archetype.id, chunk);
    return chunk;
  }

  getChunk(archetypeId: string): ECSChunk | undefined {
    return this.chunks.get(archetypeId);
  }

  removeChunk(archetypeId: string): boolean {
    return this.chunks.delete(archetypeId);
  }

  clear(): void {
    this.chunks.clear();
    this.archetypes.clear();
  }
}
