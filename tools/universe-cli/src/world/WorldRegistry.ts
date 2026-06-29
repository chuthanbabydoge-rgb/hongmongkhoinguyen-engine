import { World } from "./World.js";

export class WorldRegistry {
  private worlds = new Map<string, World>();

  register(world: World): void {
    this.worlds.set(world.id, world);
  }

  unregister(worldId: string): void {
    this.worlds.delete(worldId);
  }

  find(worldId: string): World | undefined {
    return this.worlds.get(worldId);
  }

  list(): World[] {
    return Array.from(this.worlds.values());
  }

  exists(worldId: string): boolean {
    return this.worlds.has(worldId);
  }

  clear(): void {
    this.worlds.clear();
  }
}
