export interface StorageBuffer {
  id: string;
  name: string;
  binding: number;
  set: number;
  size: number;
  data: ArrayBuffer;
  readonly: boolean;
}

export class StorageBufferManager {
  private buffers = new Map<string, StorageBuffer>();

  createBuffer(id: string, name: string, binding: number, set: number, size: number, readonly: boolean = false): StorageBuffer {
    const buffer: StorageBuffer = {
      id,
      name,
      binding,
      set,
      size,
      data: new ArrayBuffer(size),
      readonly
    };
    this.buffers.set(id, buffer);
    return buffer;
  }

  getBuffer(id: string): StorageBuffer | undefined {
    return this.buffers.get(id);
  }

  updateBuffer(id: string, data: ArrayBuffer): void {
    const buffer = this.buffers.get(id);
    if (buffer && !buffer.readonly) {
      buffer.data = data;
    }
  }

  listBuffers(): StorageBuffer[] {
    return Array.from(this.buffers.values());
  }

  clear(): void {
    this.buffers.clear();
  }
}
