export class TransformReplication {
  private position = { x: 0, y: 0, z: 0 };
  private rotation = { x: 0, y: 0, z: 0, w: 1 };
  private scale = { x: 1, y: 1, z: 1 };
  private dirty = true;

  setPosition(x: number, y: number, z: number): void {
    this.position = { x, y, z };
    this.dirty = true;
  }

  getPosition(): { x: number; y: number; z: number } {
    return this.position;
  }

  setRotation(x: number, y: number, z: number, w: number): void {
    this.rotation = { x, y, z, w };
    this.dirty = true;
  }

  getRotation(): { x: number; y: number; z: number; w: number } {
    return this.rotation;
  }

  setScale(x: number, y: number, z: number): void {
    this.scale = { x, y, z };
    this.dirty = true;
  }

  getScale(): { x: number; y: number; z: number } {
    return this.scale;
  }

  setDirty(dirty: boolean): void {
    this.dirty = dirty;
  }

  isDirty(): boolean {
    return this.dirty;
  }

  clone(): TransformReplication {
    const replication = new TransformReplication();
    replication.position = { ...this.position };
    replication.rotation = { ...this.rotation };
    replication.scale = { ...this.scale };
    replication.dirty = this.dirty;
    return replication;
  }

  toJSON(): unknown {
    return {
      position: this.position,
      rotation: this.rotation,
      scale: this.scale
    };
  }

  fromJSON(data: unknown): void {
    if (typeof data === "object" && data !== null) {
      const d = data as { position?: unknown; rotation?: unknown; scale?: unknown };
      if (typeof d.position === "object" && d.position !== null) {
        this.position = d.position as { x: number; y: number; z: number };
      }
      if (typeof d.rotation === "object" && d.rotation !== null) {
        this.rotation = d.rotation as { x: number; y: number; z: number; w: number };
      }
      if (typeof d.scale === "object" && d.scale !== null) {
        this.scale = d.scale as { x: number; y: number; z: number };
      }
    }
  }
}
