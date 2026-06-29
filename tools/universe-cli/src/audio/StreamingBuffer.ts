export class StreamingBuffer {
  private buffers: Float32Array[] = [];
  private bufferSize: number;
  private maxBuffers: number;
  private writeIndex: number = 0;
  private readIndex: number = 0;

  constructor() {
    this.bufferSize = 4096;
    this.maxBuffers = 10;
  }

  async initialize(bufferSize: number): Promise<void> {
    this.bufferSize = bufferSize;
    this.buffers = [];
    this.writeIndex = 0;
    this.readIndex = 0;
  }

  async shutdown(): Promise<void> {
    this.buffers = [];
  }

  write(data: Float32Array): void {
    if (this.buffers.length < this.maxBuffers) {
      this.buffers.push(data);
      this.writeIndex++;
    }
  }

  async readChunk(): Promise<Float32Array | null> {
    if (this.readIndex >= this.buffers.length) {
      return null;
    }
    const chunk = this.buffers[this.readIndex];
    this.readIndex++;
    return chunk;
  }

  getBufferedAmount(): number {
    return this.buffers.length * this.bufferSize;
  }

  getCapacity(): number {
    return this.maxBuffers * this.bufferSize;
  }

  getBufferCount(): number {
    return this.buffers.length;
  }

  clear(): void {
    this.buffers = [];
    this.writeIndex = 0;
    this.readIndex = 0;
  }

  isFull(): boolean {
    return this.buffers.length >= this.maxBuffers;
  }

  isEmpty(): boolean {
    return this.buffers.length === 0;
  }

  clone(): StreamingBuffer {
    const clone = new StreamingBuffer();
    clone.bufferSize = this.bufferSize;
    clone.maxBuffers = this.maxBuffers;
    return clone;
  }
}
