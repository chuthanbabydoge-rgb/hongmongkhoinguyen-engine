export class ReplicationEntity {
  id: string;
  ownerId: string;
  replicated: boolean;
  priority: number;
  lastReplicated: number;

  constructor(id: string, ownerId: string = "") {
    this.id = id;
    this.ownerId = ownerId;
    this.replicated = false;
    this.priority = 0;
    this.lastReplicated = 0;
  }

  setOwner(ownerId: string): void {
    this.ownerId = ownerId;
  }

  getOwner(): string {
    return this.ownerId;
  }

  setReplicated(replicated: boolean): void {
    this.replicated = replicated;
  }

  isReplicated(): boolean {
    return this.replicated;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  getPriority(): number {
    return this.priority;
  }

  setLastReplicated(timestamp: number): void {
    this.lastReplicated = timestamp;
  }

  getLastReplicated(): number {
    return this.lastReplicated;
  }

  clone(): ReplicationEntity {
    const entity = new ReplicationEntity(this.id, this.ownerId);
    entity.replicated = this.replicated;
    entity.priority = this.priority;
    entity.lastReplicated = this.lastReplicated;
    return entity;
  }
}
