import { EventEmitter } from "events";
import { NetworkLogger } from "./NetworkLogger.js";

export enum ComponentType {
  Transform = "transform",
  Animator = "animator",
  Physics = "physics",
  Custom = "custom"
}

export class NetworkComponent extends EventEmitter {
  id: string;
  type: ComponentType;
  private logger: NetworkLogger;
  private destroyed = false;

  constructor(id: string, type: ComponentType) {
    super();
    this.id = id;
    this.type = type;
    this.logger = new NetworkLogger();
  }

  sync(data: unknown): void {
    this.logger.debug(`Syncing component ${this.id} of type ${this.type}`);
    this.emit("sync", data);
  }

  destroy(): void {
    if (this.destroyed) {
      return;
    }

    this.destroyed = true;
    this.emit("destroyed", this.id);
  }

  isDestroyed(): boolean {
    return this.destroyed;
  }
}
