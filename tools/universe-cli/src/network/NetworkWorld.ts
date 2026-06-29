import { NetworkSettings } from "./NetworkSettings.js";
import { NetworkEntity } from "./NetworkEntity.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class NetworkWorld {
  id: string;
  private entities = new Map<string, NetworkEntity>();
  private settings: NetworkSettings;
  private logger: NetworkLogger;
  private currentTick = 0;
  private destroyed = false;

  constructor(id: string, settings: NetworkSettings) {
    this.id = id;
    this.settings = settings;
    this.logger = new NetworkLogger();
  }

  createEntity(id: string): NetworkEntity {
    const entity = new NetworkEntity(id);
    this.entities.set(id, entity);
    this.logger.debug(`Created entity: ${id} in world: ${this.id}`);
    return entity;
  }

  getEntity(id: string): NetworkEntity | undefined {
    return this.entities.get(id);
  }

  removeEntity(id: string): void {
    const entity = this.entities.get(id);
    if (entity) {
      entity.destroy();
      this.entities.delete(id);
      this.logger.debug(`Removed entity: ${id} from world: ${this.id}`);
    }
  }

  getEntities(): NetworkEntity[] {
    return Array.from(this.entities.values());
  }

  getTick(): number {
    return this.currentTick;
  }

  incrementTick(): void {
    this.currentTick++;
  }

  tick(deltaTime: number): void {
    if (this.destroyed) {
      return;
    }

    this.incrementTick();

    for (const entity of this.entities.values()) {
      entity.tick(deltaTime);
    }
  }

  destroy(): void {
    if (this.destroyed) {
      return;
    }

    for (const entity of this.entities.values()) {
      entity.destroy();
    }

    this.entities.clear();
    this.destroyed = true;
    this.logger.info(`Destroyed world: ${this.id}`);
  }

  isDestroyed(): boolean {
    return this.destroyed;
  }
}
