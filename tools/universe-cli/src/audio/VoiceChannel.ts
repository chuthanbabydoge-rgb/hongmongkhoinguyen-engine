import { AudioSource } from "./AudioSource.js";

export class VoiceChannel {
  id: string;
  userId: string;
  source: AudioSource;
  volume: number;
  muted: boolean;
  connected: boolean;

  constructor(id: string, userId: string) {
    this.id = id;
    this.userId = userId;
    this.source = new AudioSource(id);
    this.volume = 1.0;
    this.muted = false;
    this.connected = false;
  }

  connect(): void {
    this.connected = true;
  }

  disconnect(): void {
    this.connected = false;
    this.source.stop();
  }

  isConnected(): boolean {
    return this.connected;
  }

  play(): void {
    if (this.connected && !this.muted) {
      this.source.play();
    }
  }

  stop(): void {
    this.source.stop();
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    this.source.setVolume(volume);
  }

  getVolume(): number {
    return this.volume;
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.source.setMute(muted);
  }

  isMuted(): boolean {
    return this.muted;
  }

  update(deltaTime: number): void {
    // Update voice channel
  }

  clone(): VoiceChannel {
    const clone = new VoiceChannel(this.id, this.userId);
    clone.volume = this.volume;
    clone.muted = this.muted;
    clone.connected = this.connected;
    return clone;
  }
}
