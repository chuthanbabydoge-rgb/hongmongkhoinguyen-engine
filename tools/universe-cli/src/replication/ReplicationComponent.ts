export class ReplicationComponent {
  id: string;
  type: string;
  entityId: string;
  replicated: boolean;
  dirty: boolean;

  constructor(id: string, type: string, entityId: string = "") {
    this.id = id;
    this.type = type;
    this.entityId = entityId;
    this.replicated = false;
    this.dirty = false;
  }

  setEntity(entityId: string): void {
    this.entityId = entityId;
  }

  getEntity(): string {
    return this.entityId;
  }

  setReplicated(replicated: boolean): void {
    this.replicated = replicated;
  }

  isReplicated(): boolean {
    return this.replicated;
  }

  setDirty(dirty: boolean): void {
    this.dirty = dirty;
  }

  isDirty(): boolean {
    return this.dirty;
  }

  clone(): ReplicationComponent {
    const component = new ReplicationComponent(this.id, this.type, this.entityId);
    component.replicated = this.replicated;
    component.dirty = this.dirty;
    return component;
  }
}
