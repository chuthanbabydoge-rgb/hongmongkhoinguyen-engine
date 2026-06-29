import { AudioType, AudioFormat } from "./Audio.js";

export class AudioClip {
  id: string;
  name: string;
  type: AudioType;
  format: AudioFormat;
  duration: number;
  sampleRate: number;
  channels: number;
  bitrate: number;
  data: ArrayBuffer | null;
  streaming: boolean;
  compressed: boolean;
  loaded: boolean;

  constructor(
    id: string,
    name: string,
    type: AudioType,
    format: AudioFormat,
    duration: number,
    sampleRate: number = 44100,
    channels: number = 2
  ) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.format = format;
    this.duration = duration;
    this.sampleRate = sampleRate;
    this.channels = channels;
    this.bitrate = 0;
    this.data = null;
    this.streaming = false;
    this.compressed = false;
    this.loaded = false;
  }

  load(data: ArrayBuffer): void {
    this.data = data;
    this.loaded = true;
  }

  unload(): void {
    this.data = null;
    this.loaded = false;
  }

  isLoaded(): boolean {
    return this.loaded;
  }

  getSize(): number {
    return this.data ? this.data.byteLength : 0;
  }

  setStreaming(streaming: boolean): void {
    this.streaming = streaming;
  }

  setCompressed(compressed: boolean): void {
    this.compressed = compressed;
  }

  setBitrate(bitrate: number): void {
    this.bitrate = bitrate;
  }

  clone(): AudioClip {
    const clone = new AudioClip(
      this.id,
      this.name,
      this.type,
      this.format,
      this.duration,
      this.sampleRate,
      this.channels
    );
    clone.bitrate = this.bitrate;
    clone.streaming = this.streaming;
    clone.compressed = this.compressed;
    if (this.data) {
      clone.data = this.data.slice(0);
      clone.loaded = true;
    }
    return clone;
  }
}
