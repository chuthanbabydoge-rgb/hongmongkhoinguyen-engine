import { EventEmitter } from "events";
import { AudioClip } from "./AudioClip.js";
import { AudioSource } from "./AudioSource.js";
import { AudioListener } from "./AudioListener.js";
import { AudioMixer } from "./AudioMixer.js";
import { AudioRegistry } from "./AudioRegistry.js";
import { AudioSettings } from "./AudioSettings.js";
import { AudioStatistics } from "./AudioStatistics.js";
import { AudioLogger } from "./AudioLogger.js";

export class AudioManager extends EventEmitter {
  private static instance: AudioManager;
  private registry: AudioRegistry;
  private mixer: AudioMixer;
  private settings: AudioSettings;
  private statistics: AudioStatistics;
  private logger: AudioLogger;
  private sources: Map<string, AudioSource> = new Map();
  private audioListeners: Map<string, AudioListener> = new Map();
  private initialized: boolean = false;

  private constructor() {
    super();
    this.registry = AudioRegistry.getInstance();
    this.mixer = new AudioMixer("default", "Default Mixer");
    this.settings = new AudioSettings();
    this.statistics = new AudioStatistics();
    this.logger = new AudioLogger();
  }

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }
    return AudioManager.instance;
  }

  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    this.logger.info("Initializing Audio Manager");
    await this.mixer.initialize();
    this.initialized = true;
    this.emit("initialized");
    this.logger.info("Audio Manager initialized");
  }

  async shutdown(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.logger.info("Shutting down Audio Manager");
    
    for (const source of this.sources.values()) {
      source.stop();
    }
    this.sources.clear();
    this.audioListeners.clear();

    await this.mixer.shutdown();
    this.initialized = false;
    this.emit("shutdown");
    this.logger.info("Audio Manager shutdown");
  }

  createSource(id: string): AudioSource {
    const source = new AudioSource(id);
    this.sources.set(id, source);
    this.statistics.incrementSourceCount();
    this.emit("sourceCreated", source);
    return source;
  }

  destroySource(id: string): void {
    const source = this.sources.get(id);
    if (source) {
      source.stop();
      this.sources.delete(id);
      this.statistics.decrementSourceCount();
      this.emit("sourceDestroyed", source);
    }
  }

  getSource(id: string): AudioSource | undefined {
    return this.sources.get(id);
  }

  getAllSources(): AudioSource[] {
    return Array.from(this.sources.values());
  }

  createListener(id: string, type: any = "main" as any): AudioListener {
    const listener = new AudioListener(id, type);
    this.audioListeners.set(id, listener);
    this.statistics.incrementListenerCount();
    this.emit("listenerCreated", listener);
    return listener;
  }

  destroyListener(id: string): void {
    const listener = this.audioListeners.get(id);
    if (listener) {
      this.audioListeners.delete(id);
      this.statistics.decrementListenerCount();
      this.emit("listenerDestroyed", listener);
    }
  }

  getListener(id: string): AudioListener | undefined {
    return this.audioListeners.get(id);
  }

  getAllListeners(): AudioListener[] {
    return Array.from(this.audioListeners.values());
  }

  getMainListener(): AudioListener | undefined {
    return this.audioListeners.get("main");
  }

  playClip(clipId: string, sourceId: string): boolean {
    const clip = this.registry.getClip(clipId);
    const source = this.sources.get(sourceId);
    
    if (clip && source) {
      source.setClip(clip);
      source.play();
      this.statistics.incrementPlayCount();
      this.emit("clipPlayed", clip, source);
      return true;
    }
    return false;
  }

  stopClip(sourceId: string): void {
    const source = this.sources.get(sourceId);
    if (source) {
      source.stop();
      this.emit("clipStopped", source);
    }
  }

  pauseClip(sourceId: string): void {
    const source = this.sources.get(sourceId);
    if (source) {
      source.pause();
      this.emit("clipPaused", source);
    }
  }

  resumeClip(sourceId: string): void {
    const source = this.sources.get(sourceId);
    if (source) {
      source.resume();
      this.emit("clipResumed", source);
    }
  }

  setMasterVolume(volume: number): void {
    this.settings.setMasterVolume(volume);
    this.mixer.setMasterVolume(volume);
    this.emit("masterVolumeChanged", volume);
  }

  getMasterVolume(): number {
    return this.settings.getMasterVolume();
  }

  mute(): void {
    this.mixer.setMute(true);
    this.emit("muted");
  }

  unmute(): void {
    this.mixer.setMute(false);
    this.emit("unmuted");
  }

  isMuted(): boolean {
    return this.mixer.isMuted();
  }

  getMixer(): AudioMixer {
    return this.mixer;
  }

  getRegistry(): AudioRegistry {
    return this.registry;
  }

  getSettings(): AudioSettings {
    return this.settings;
  }

  getStatistics(): AudioStatistics {
    return this.statistics;
  }

  getLogger(): AudioLogger {
    return this.logger;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  update(deltaTime: number): void {
    if (!this.initialized) {
      return;
    }

    this.mixer.update(deltaTime);
    this.statistics.update(deltaTime);
  }
}
