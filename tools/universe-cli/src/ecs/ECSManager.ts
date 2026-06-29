import { ECSWorld, createECSWorldId, ECSQuery } from "./ECS.js";
import { ECSQueryImpl } from "./ECSQuery.js";
import { ECSScheduler } from "./ECSScheduler.js";
import { ECSCommandBuffer } from "./ECSCommandBuffer.js";
import { ECSAllocator } from "./ECSAllocator.js";

export class ECSManager {
  private static instance: ECSManager;
  private worlds = new Map<string, ECSWorld>();
  readonly scheduler = new ECSScheduler();
  readonly commandBuffer = new ECSCommandBuffer();
  readonly allocator = new ECSAllocator();

  constructor() {
  }

  static getInstance(): ECSManager {
    if (!ECSManager.instance) {
      ECSManager.instance = new ECSManager();
    }
    return ECSManager.instance;
  }

  static reset(): void {
    ECSManager.instance = new ECSManager();
  }

  createWorld(name: string): ECSWorld {
    const world: ECSWorld = {
      id: createECSWorldId(),
      name,
      entities: new Map(),
      components: new Map(),
      systems: []
    };
    this.worlds.set(world.id, world);
    return world;
  }

  destroyWorld(worldId: string): boolean {
    return this.worlds.delete(worldId);
  }

  getWorld(worldId: string): ECSWorld | undefined {
    return this.worlds.get(worldId);
  }

  listWorlds(): ECSWorld[] {
    return Array.from(this.worlds.values());
  }

  createQuery(worldId: string): ECSQueryImpl | null {
    const world = this.worlds.get(worldId);
    if (world) {
      return new ECSQueryImpl(world);
    }
    return null;
  }

  update(deltaTime: number): void {
    this.scheduler.update(deltaTime);
    this.commandBuffer.execute();
  }
}
