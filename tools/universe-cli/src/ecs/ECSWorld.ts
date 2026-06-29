import { ECSWorld } from "./ECS.js";

export class ECSWorldManager {
  private worlds = new Map<string, ECSWorld>();

  create(name: string): ECSWorld {
    const world: ECSWorld = {
      id: `world_${Date.now()}`,
      name,
      entities: new Map(),
      components: new Map(),
      systems: []
    };
    this.worlds.set(world.id, world);
    return world;
  }

  get(worldId: string): ECSWorld | undefined {
    return this.worlds.get(worldId);
  }

  remove(worldId: string): boolean {
    return this.worlds.delete(worldId);
  }

  list(): ECSWorld[] {
    return Array.from(this.worlds.values());
  }

  clear(): void {
    this.worlds.clear();
  }
}
