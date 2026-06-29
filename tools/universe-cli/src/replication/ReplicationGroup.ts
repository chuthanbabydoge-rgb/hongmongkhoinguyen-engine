import { ReplicationEntity } from "./ReplicationEntity.js";

export class ReplicationGroup {
  id: string;
  entities: Map<string, ReplicationEntity>;
  priority: number;
  channel: string;

  constructor(id: string, priority: number = 0, channel: string = "reliable") {
    this.id = id;
    this.entities = new Map();
    this.priority = priority;
    this.channel = channel;
  }

  addEntity(entity: ReplicationEntity): void {
    this.entities.set(entity.id, entity);
  }

  removeEntity(id: string): void {
    this.entities.delete(id);
  }

  getEntity(id: string): ReplicationEntity | undefined {
    return this.entities.get(id);
  }

  getAllEntities(): ReplicationEntity[] {
    return Array.from(this.entities.values());
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  getPriority(): number {
    return this.priority;
  }

  setChannel(channel: string): void {
    this.channel = channel;
  }

  getChannel(): string {
    return this.channel;
  }

  getCount(): number {
    return this.entities.size;
  }

  clone(): ReplicationGroup {
    const group = new ReplicationGroup(this.id, this.priority, this.channel);
    this.entities.forEach((entity) => {
      group.addEntity(entity.clone());
    });
    return group;
  }
}
