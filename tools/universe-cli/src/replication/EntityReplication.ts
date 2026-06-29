import { ReplicationEntity } from "./ReplicationEntity.js";

export class EntityReplication {
  private entity: ReplicationEntity;
  private components: string[] = [];
  private active = true;

  constructor(entity: ReplicationEntity) {
    this.entity = entity;
  }

  getEntity(): ReplicationEntity {
    return this.entity;
  }

  addComponent(componentId: string): void {
    if (!this.components.includes(componentId)) {
      this.components.push(componentId);
    }
  }

  removeComponent(componentId: string): void {
    const index = this.components.indexOf(componentId);
    if (index > -1) {
      this.components.splice(index, 1);
    }
  }

  getComponents(): string[] {
    return this.components;
  }

  setActive(active: boolean): void {
    this.active = active;
  }

  isActive(): boolean {
    return this.active;
  }

  clone(): EntityReplication {
    const replication = new EntityReplication(this.entity.clone());
    replication.components = [...this.components];
    replication.active = this.active;
    return replication;
  }
}
