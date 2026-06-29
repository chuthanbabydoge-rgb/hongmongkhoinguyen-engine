import { PhysicsWorld } from "./PhysicsWorld.js";
import { PhysicsSettings } from "./PhysicsSettings.js";
import { PhysicsLogger } from "./PhysicsLogger.js";
import { createPhysicsId } from "./Physics.js";

export class PhysicsManager {
  private static instance: PhysicsManager;
  private worlds = new Map<string, PhysicsWorld>();
  private settings: PhysicsSettings;
  private logger: PhysicsLogger;
  private initialized = false;
  private paused = false;
  private id: string;

  private constructor() {
    this.id = createPhysicsId();
    this.settings = new PhysicsSettings();
    this.logger = new PhysicsLogger(this.id);
  }

  static getInstance(): PhysicsManager {
    if (!PhysicsManager.instance) {
      PhysicsManager.instance = new PhysicsManager();
    }
    return PhysicsManager.instance;
  }

  async initialize(): Promise<void> {
    if (this.initialized) {
      this.logger.warn("PhysicsManager already initialized");
      return;
    }

    this.logger.log("Initializing PhysicsManager");
    this.initialized = true;
    this.logger.success("PhysicsManager initialized");
  }

  async shutdown(): Promise<void> {
    if (!this.initialized) {
      this.logger.warn("PhysicsManager not initialized");
      return;
    }

    this.logger.log("Shutting down PhysicsManager");
    
    for (const world of this.worlds.values()) {
      world.destroy();
    }
    this.worlds.clear();
    
    this.initialized = false;
    this.logger.success("PhysicsManager shutdown");
  }

  step(dt: number): void {
    if (!this.initialized || this.paused) {
      return;
    }

    for (const world of this.worlds.values()) {
      world.step(dt);
    }
  }

  pause(): void {
    this.paused = true;
    this.logger.log("PhysicsManager paused");
  }

  resume(): void {
    this.paused = false;
    this.logger.log("PhysicsManager resumed");
  }

  createWorld(worldId?: string): PhysicsWorld {
    const id = worldId || createPhysicsId();
    const world = new PhysicsWorld(id, this.settings);
    this.worlds.set(id, world);
    this.logger.log(`Created physics world: ${id}`);
    return world;
  }

  destroyWorld(worldId: string): boolean {
    const world = this.worlds.get(worldId);
    if (world) {
      world.destroy();
      this.worlds.delete(worldId);
      this.logger.log(`Destroyed physics world: ${worldId}`);
      return true;
    }
    return false;
  }

  getWorld(worldId: string): PhysicsWorld | undefined {
    return this.worlds.get(worldId);
  }

  getWorlds(): PhysicsWorld[] {
    return Array.from(this.worlds.values());
  }

  raycast(origin: [number, number, number], direction: [number, number, number], maxDistance: number) {
    // Default to first world
    const world = this.worlds.values().next().value;
    if (world) {
      return world.raycast(origin, direction, maxDistance);
    }
    return null;
  }

  overlap(position: [number, number, number], radius: number) {
    const world = this.worlds.values().next().value;
    if (world) {
      return world.overlap(position, radius);
    }
    return [];
  }

  sweep(start: [number, number, number], end: [number, number, number], radius: number) {
    const world = this.worlds.values().next().value;
    if (world) {
      return world.sweep(start, end, radius);
    }
    return null;
  }

  simulate(dt: number): void {
    this.step(dt);
  }

  getSettings(): PhysicsSettings {
    return this.settings;
  }

  getLogger(): PhysicsLogger {
    return this.logger;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  isPaused(): boolean {
    return this.paused;
  }

  clear(): void {
    for (const world of this.worlds.values()) {
      world.destroy();
    }
    this.worlds.clear();
  }
}
