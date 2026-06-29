import { AudioClip } from "./AudioClip.js";
import { AudioSource } from "./AudioSource.js";
import { AudioListener } from "./AudioListener.js";
import { AudioMixer } from "./AudioMixer.js";

export class AudioRegistry {
  private static instance: AudioRegistry;
  private clips: Map<string, AudioClip> = new Map();
  private sources: Map<string, AudioSource> = new Map();
  private listeners: Map<string, AudioListener> = new Map();
  private mixers: Map<string, AudioMixer> = new Map();

  private constructor() {}

  static getInstance(): AudioRegistry {
    if (!AudioRegistry.instance) {
      AudioRegistry.instance = new AudioRegistry();
    }
    return AudioRegistry.instance;
  }

  registerClip(clip: AudioClip): void {
    this.clips.set(clip.id, clip);
  }

  unregisterClip(id: string): void {
    this.clips.delete(id);
  }

  getClip(id: string): AudioClip | undefined {
    return this.clips.get(id);
  }

  getClipByName(name: string): AudioClip | undefined {
    return Array.from(this.clips.values()).find(clip => clip.name === name);
  }

  getAllClips(): AudioClip[] {
    return Array.from(this.clips.values());
  }

  getClipsByType(type: any): AudioClip[] {
    return Array.from(this.clips.values()).filter(clip => clip.type === type);
  }

  registerSource(source: AudioSource): void {
    this.sources.set(source.id, source);
  }

  unregisterSource(id: string): void {
    this.sources.delete(id);
  }

  getSource(id: string): AudioSource | undefined {
    return this.sources.get(id);
  }

  getAllSources(): AudioSource[] {
    return Array.from(this.sources.values());
  }

  registerListener(listener: AudioListener): void {
    this.listeners.set(listener.id, listener);
  }

  unregisterListener(id: string): void {
    this.listeners.delete(id);
  }

  getListener(id: string): AudioListener | undefined {
    return this.listeners.get(id);
  }

  getAllListeners(): AudioListener[] {
    return Array.from(this.listeners.values());
  }

  registerMixer(mixer: AudioMixer): void {
    this.mixers.set(mixer.id, mixer);
  }

  unregisterMixer(id: string): void {
    this.mixers.delete(id);
  }

  getMixer(id: string): AudioMixer | undefined {
    return this.mixers.get(id);
  }

  getAllMixers(): AudioMixer[] {
    return Array.from(this.mixers.values());
  }

  clear(): void {
    this.clips.clear();
    this.sources.clear();
    this.listeners.clear();
    this.mixers.clear();
  }

  getStatistics(): {
    clipCount: number;
    sourceCount: number;
    listenerCount: number;
    mixerCount: number;
  } {
    return {
      clipCount: this.clips.size,
      sourceCount: this.sources.size,
      listenerCount: this.listeners.size,
      mixerCount: this.mixers.size
    };
  }
}
