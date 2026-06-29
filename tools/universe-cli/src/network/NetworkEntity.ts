import { EventEmitter } from "events";
import { NetworkLogger } from "./NetworkLogger.js";

export class NetworkEntity extends EventEmitter {
  id: string;
  private destroyed = false;
  private logger: NetworkLogger;

  constructor(id: string) {
    super();
    this.id = id;
    this.logger = new NetworkLogger();
  }

  spawn(): void {
    this.logger.info(`Spawning entity: ${this.id}`);
    this.emit("spawned", this.id);
  }

  despawn(): void {
    this.logger.info(`Despawning entity: ${this.id}`);
    this.emit("despawned", this.id);
  }

  destroy(): void {
    if (this.destroyed) {
      return;
    }

    this.despawn();
    this.destroyed = true;
    this.emit("destroyed", this.id);
  }

  isDestroyed(): boolean {
    return this.destroyed;
  }

  tick(deltaTime: number): void {
    if (this.destroyed) {
      return;
    }

    this.emit("tick", deltaTime);
  }
}
