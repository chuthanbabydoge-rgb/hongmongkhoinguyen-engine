import { ReplicationComponent } from "./ReplicationComponent.js";

export class ComponentReplication {
  private component: ReplicationComponent;
  private data: unknown;
  private dirty = true;

  constructor(component: ReplicationComponent, data: unknown = null) {
    this.component = component;
    this.data = data;
  }

  getComponent(): ReplicationComponent {
    return this.component;
  }

  setData(data: unknown): void {
    this.data = data;
    this.dirty = true;
  }

  getData(): unknown {
    return this.data;
  }

  setDirty(dirty: boolean): void {
    this.dirty = dirty;
  }

  isDirty(): boolean {
    return this.dirty;
  }

  clone(): ComponentReplication {
    const replication = new ComponentReplication(this.component.clone(), this.data);
    replication.dirty = this.dirty;
    return replication;
  }
}
