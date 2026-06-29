export interface UniformBuffer {
  id: string;
  name: string;
  binding: number;
  set: number;
  size: number;
  data: ArrayBuffer;
}

export class UniformBufferManager {
  private buffers = new Map<string, UniformBuffer>();

  createBuffer(id: string, name: string, binding: number, set: number, size: number): UniformBuffer {
    const buffer: UniformBuffer = {
      id,
      name,
      binding,
      set,
      size,
      data: new ArrayBuffer(size)
    };
    this.buffers.set(id, buffer);
    return buffer;
  }

  getBuffer(id: string): UniformBuffer | undefined {
    return this.buffers.get(id);
  }

  updateBuffer(id: string, data: ArrayBuffer): void {
    const buffer = this.buffers.get(id);
    if (buffer) {
      buffer.data = data;
    }
  }

  listBuffers(): UniformBuffer[] {
    return Array.from(this.buffers.values());
  }

  clear(): void {
    this.buffers.clear();
  }
}
