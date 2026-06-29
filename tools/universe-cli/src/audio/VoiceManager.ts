import { EventEmitter } from "events";
import { VoiceChannel } from "./VoiceChannel.js";
import { VoiceRecorder } from "./VoiceRecorder.js";

export class VoiceManager extends EventEmitter {
  private channels: Map<string, VoiceChannel> = new Map();
  private recorder: VoiceRecorder;
  private enabled: boolean;
  private noiseGateEnabled: boolean;
  private noiseSuppressionEnabled: boolean;

  constructor() {
    super();
    this.recorder = new VoiceRecorder();
    this.enabled = true;
    this.noiseGateEnabled = true;
    this.noiseSuppressionEnabled = true;
  }

  async initialize(): Promise<void> {
    await this.recorder.initialize();
  }

  async shutdown(): Promise<void> {
    await this.recorder.shutdown();
    this.channels.clear();
  }

  createChannel(id: string, userId: string): VoiceChannel {
    const channel = new VoiceChannel(id, userId);
    this.channels.set(id, channel);
    this.emit("channelCreated", channel);
    return channel;
  }

  destroyChannel(id: string): void {
    const channel = this.channels.get(id);
    if (channel) {
      channel.stop();
      this.channels.delete(id);
      this.emit("channelDestroyed", channel);
    }
  }

  getChannel(id: string): VoiceChannel | undefined {
    return this.channels.get(id);
  }

  getAllChannels(): VoiceChannel[] {
    return Array.from(this.channels.values());
  }

  getRecorder(): VoiceRecorder {
    return this.recorder;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setNoiseGateEnabled(enabled: boolean): void {
    this.noiseGateEnabled = enabled;
  }

  isNoiseGateEnabled(): boolean {
    return this.noiseGateEnabled;
  }

  setNoiseSuppressionEnabled(enabled: boolean): void {
    this.noiseSuppressionEnabled = enabled;
  }

  isNoiseSuppressionEnabled(): boolean {
    return this.noiseSuppressionEnabled;
  }

  update(deltaTime: number): void {
    for (const channel of this.channels.values()) {
      channel.update(deltaTime);
    }
    this.recorder.update(deltaTime);
  }

  clone(): VoiceManager {
    const clone = new VoiceManager();
    clone.enabled = this.enabled;
    clone.noiseGateEnabled = this.noiseGateEnabled;
    clone.noiseSuppressionEnabled = this.noiseSuppressionEnabled;
    return clone;
  }
}
