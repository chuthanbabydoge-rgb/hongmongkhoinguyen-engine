import { AudioClip } from "./AudioClip.js";
import { AudioSource } from "./AudioSource.js";
import { AudioListener } from "./AudioListener.js";
import { AudioMixer } from "./AudioMixer.js";

export class AudioContext {
  private activeClip: AudioClip | null = null;
  private activeSource: AudioSource | null = null;
  private activeListener: AudioListener | null = null;
  private mixer: AudioMixer | null = null;
  private time: number = 0;
  private deltaTime: number = 0;

  setActiveClip(clip: AudioClip | null): void {
    this.activeClip = clip;
  }

  getActiveClip(): AudioClip | null {
    return this.activeClip;
  }

  setActiveSource(source: AudioSource | null): void {
    this.activeSource = source;
  }

  getActiveSource(): AudioSource | null {
    return this.activeSource;
  }

  setActiveListener(listener: AudioListener | null): void {
    this.activeListener = listener;
  }

  getActiveListener(): AudioListener | null {
    return this.activeListener;
  }

  setMixer(mixer: AudioMixer | null): void {
    this.mixer = mixer;
  }

  getMixer(): AudioMixer | null {
    return this.mixer;
  }

  setTime(time: number): void {
    this.time = time;
  }

  getTime(): number {
    return this.time;
  }

  setDeltaTime(deltaTime: number): void {
    this.deltaTime = deltaTime;
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  update(deltaTime: number): void {
    this.deltaTime = deltaTime;
    this.time += deltaTime;
  }

  reset(): void {
    this.activeClip = null;
    this.activeSource = null;
    this.activeListener = null;
    this.mixer = null;
    this.time = 0;
    this.deltaTime = 0;
  }

  validate(): boolean {
    return this.activeSource !== null || this.activeClip !== null;
  }

  clone(): AudioContext {
    const clone = new AudioContext();
    clone.activeClip = this.activeClip;
    clone.activeSource = this.activeSource;
    clone.activeListener = this.activeListener;
    clone.mixer = this.mixer;
    clone.time = this.time;
    clone.deltaTime = this.deltaTime;
    return clone;
  }
}
