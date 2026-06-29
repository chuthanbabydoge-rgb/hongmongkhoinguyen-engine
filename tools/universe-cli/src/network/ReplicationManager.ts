import { EventEmitter } from "events";
import { ReplicationData, ReplicatedField, FieldType } from "./Replication.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class ReplicationManager extends EventEmitter {
  private replicatedEntities = new Map<string, ReplicationData>();
  private logger: NetworkLogger;

  constructor() {
    super();
    this.logger = new NetworkLogger();
  }

  addEntity(entityId: string): void {
    this.replicatedEntities.set(entityId, {
      entityId,
      fields: [],
      timestamp: Date.now()
    });
    this.logger.debug(`Added replicated entity: ${entityId}`);
  }

  removeEntity(entityId: string): void {
    this.replicatedEntities.delete(entityId);
    this.logger.debug(`Removed replicated entity: ${entityId}`);
  }

  replicateField(entityId: string, field: ReplicatedField): void {
    const data = this.replicatedEntities.get(entityId);
    if (!data) {
      this.logger.warn(`Entity not found for replication: ${entityId}`);
      return;
    }

    const existingIndex = data.fields.findIndex(f => f.name === field.name);
    if (existingIndex >= 0) {
      data.fields[existingIndex] = field;
    } else {
      data.fields.push(field);
    }

    data.timestamp = Date.now();
    this.emit("fieldReplicated", entityId, field);
  }

  getReplicationData(entityId: string): ReplicationData | undefined {
    return this.replicatedEntities.get(entityId);
  }

  getAllReplicationData(): ReplicationData[] {
    return Array.from(this.replicatedEntities.values());
  }

  tick(deltaTime: number): void {
    for (const data of this.replicatedEntities.values()) {
      this.emit("replicate", data);
    }
  }
}
