export class Snapshot {
  id: string;
  tick: number;
  timestamp: number;
  data: Record<string, unknown>;
  size: number;

  constructor(id: string, tick: number, data: Record<string, unknown> = {}) {
    this.id = id;
    this.tick = tick;
    this.timestamp = Date.now();
    this.data = data;
    this.size = JSON.stringify(data).length;
  }

  getTick(): number {
    return this.tick;
  }

  getTimestamp(): number {
    return this.timestamp;
  }

  getData(): Record<string, unknown> {
    return this.data;
  }

  getSize(): number {
    return this.size;
  }

  clone(): Snapshot {
    return new Snapshot(this.id, this.tick, { ...this.data });
  }

  toJSON(): unknown {
    return {
      id: this.id,
      tick: this.tick,
      timestamp: this.timestamp,
      data: this.data,
      size: this.size
    };
  }

  fromJSON(json: unknown): void {
    if (typeof json === "object" && json !== null) {
      const data = json as { id?: string; tick?: number; timestamp?: number; data?: Record<string, unknown>; size?: number };
      if (data.id) this.id = data.id;
      if (data.tick !== undefined) this.tick = data.tick;
      if (data.timestamp !== undefined) this.timestamp = data.timestamp;
      if (data.data) this.data = data.data;
      if (data.size !== undefined) this.size = data.size;
    }
  }
}
