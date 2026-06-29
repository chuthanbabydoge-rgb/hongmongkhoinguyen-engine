export interface RenderBuffer {
  id: string;
  size: number;
  usage: string[];
  stride: number;
}

export class RenderBufferManager {
  private buffers = new Map<string, RenderBuffer>();

  createBuffer(id: string, size: number, stride: number = 0): RenderBuffer {
    const buffer: RenderBuffer = {
      id,
      size,
      usage: [],
      stride
    };
    this.buffers.set(id, buffer);
    return buffer;
  }

  getBuffer(id: string): RenderBuffer | undefined {
    return this.buffers.get(id);
  }

  removeBuffer(id: string): boolean {
    return this.buffers.delete(id);
  }

  listBuffers(): RenderBuffer[] {
    return Array.from(this.buffers.values());
  }
}
