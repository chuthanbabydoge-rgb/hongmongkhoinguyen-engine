import { EntityComponent } from "./Entity.js";

export interface EntityArchetype {
  id: string;
  name: string;
  components: string[];
}

export class EntityArchetypeManager {
  private archetypes = new Map<string, EntityArchetype>();

  createArchetype(id: string, name: string, components: string[]): EntityArchetype {
    const archetype: EntityArchetype = {
      id,
      name,
      components
    };
    this.archetypes.set(id, archetype);
    return archetype;
  }

  getArchetype(id: string): EntityArchetype | undefined {
    return this.archetypes.get(id);
  }

  listArchetypes(): EntityArchetype[] {
    return Array.from(this.archetypes.values());
  }

  removeArchetype(id: string): void {
    this.archetypes.delete(id);
  }

  matches(entity: EntityComponent[], archetype: EntityArchetype): boolean {
    const entityComponentTypes = entity.map((c) => c.type);
    return archetype.components.every((comp) => entityComponentTypes.includes(comp));
  }
}
