import { AudioClip } from "./AudioClip.js";
import { StreamingBuffer } from "./StreamingBuffer.js";

export class StreamingAudio {
  private clip: AudioClip;
  private buffer: StreamingBuffer;
  private streaming: boolean;
  private bufferSize: number;
  private preloadAmount: number;

  constructor(clip: AudioClip) {
    this.clip = clip;
    this.buffer = new StreamingBuffer();
    this.streaming = false;
    this.bufferSize = 4096;
    this.preloadAmount = 3;
  }

  async start(): Promise<void> {
    this.streaming = true;
    await this.buffer.initialize(this.bufferSize);
  }

  async stop(): Promise<void> {
    this.streaming = false;
    await this.buffer.shutdown();
  }

  isStreaming(): boolean {
    return this.streaming;
  }

  setBufferSize(size: number): void {
    this.bufferSize = size;
  }

  getBufferSize(): number {
    return this.bufferSize;
  }

  setPreloadAmount(amount: number): void {
    this.preloadAmount = amount;
  }

  getPreloadAmount(): number {
    return this.preloadAmount;
  }

  async readChunk(): Promise<Float32Array | null> {
    if (!this.streaming) {
      return null;
    }
    return await this.buffer.readChunk();
  }

  getBufferedAmount(): number {
    return this.buffer.getBufferedAmount();
  }

  getBufferCapacity(): number {
    return this.buffer.getCapacity();
  }

  getBufferProgress(): number {
    return this.buffer.getBufferedAmount() / this.buffer.getCapacity();
  }

  clone(): StreamingAudio {
    const clone = new StreamingAudio(this.clip);
    clone.bufferSize = this.bufferSize;
    clone.preloadAmount = this.preloadAmount;
    return clone;
  }
}
