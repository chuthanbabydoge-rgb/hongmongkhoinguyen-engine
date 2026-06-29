export class StateReplication {
  private state: Record<string, unknown> = {};
  private dirty = true;

  setState(key: string, value: unknown): void {
    this.state[key] = value;
    this.dirty = true;
  }

  getState(key: string): unknown {
    return this.state[key];
  }

  getAllState(): Record<string, unknown> {
    return { ...this.state };
  }

  removeState(key: string): void {
    delete this.state[key];
    this.dirty = true;
  }

  setDirty(dirty: boolean): void {
    this.dirty = dirty;
  }

  isDirty(): boolean {
    return this.dirty;
  }

  clone(): StateReplication {
    const replication = new StateReplication();
    replication.state = { ...this.state };
    replication.dirty = this.dirty;
    return replication;
  }

  toJSON(): unknown {
    return this.state;
  }

  fromJSON(data: unknown): void {
    if (typeof data === "object" && data !== null) {
      this.state = data as Record<string, unknown>;
      this.dirty = true;
    }
  }
}
