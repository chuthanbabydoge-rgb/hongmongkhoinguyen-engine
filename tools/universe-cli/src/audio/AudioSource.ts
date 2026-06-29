import { AudioClip } from "./AudioClip.js";
import { AudioState } from "./Audio.js";

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export class AudioSource {
  id: string;
  clip: AudioClip | null;
  state: AudioState;
  volume: number;
  pitch: number;
  loop: boolean;
  priority: number;
  mute: boolean;
  spatialBlend: number;
  minDistance: number;
  maxDistance: number;
  position: Vector3;
  velocity: Vector3;
  dopplerLevel: number;
  coneInnerAngle: number;
  coneOuterAngle: number;
  coneOuterGain: number;

  constructor(id: string) {
    this.id = id;
    this.clip = null;
    this.state = AudioState.Stopped;
    this.volume = 1.0;
    this.pitch = 1.0;
    this.loop = false;
    this.priority = 0;
    this.mute = false;
    this.spatialBlend = 0.0;
    this.minDistance = 1.0;
    this.maxDistance = 100.0;
    this.position = { x: 0, y: 0, z: 0 };
    this.velocity = { x: 0, y: 0, z: 0 };
    this.dopplerLevel = 1.0;
    this.coneInnerAngle = 360.0;
    this.coneOuterAngle = 360.0;
    this.coneOuterGain = 0.0;
  }

  setClip(clip: AudioClip): void {
    this.clip = clip;
  }

  getClip(): AudioClip | null {
    return this.clip;
  }

  play(): void {
    if (this.clip) {
      this.state = AudioState.Playing;
    }
  }

  pause(): void {
    this.state = AudioState.Paused;
  }

  resume(): void {
    if (this.state === AudioState.Paused) {
      this.state = AudioState.Playing;
    }
  }

  stop(): void {
    this.state = AudioState.Stopped;
  }

  seek(time: number): void {
    // Seek implementation
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  getVolume(): number {
    return this.mute ? 0 : this.volume;
  }

  setPitch(pitch: number): void {
    this.pitch = Math.max(0.1, Math.min(2, pitch));
  }

  getPitch(): number {
    return this.pitch;
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
  }

  isLooping(): boolean {
    return this.loop;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  getPriority(): number {
    return this.priority;
  }

  setMute(mute: boolean): void {
    this.mute = mute;
  }

  isMuted(): boolean {
    return this.mute;
  }

  setSpatialBlend(blend: number): void {
    this.spatialBlend = Math.max(0, Math.min(1, blend));
  }

  getSpatialBlend(): number {
    return this.spatialBlend;
  }

  setMinDistance(distance: number): void {
    this.minDistance = Math.max(0, distance);
  }

  setMaxDistance(distance: number): void {
    this.maxDistance = Math.max(this.minDistance, distance);
  }

  setPosition(x: number, y: number, z: number): void {
    this.position = { x, y, z };
  }

  getPosition(): Vector3 {
    return { ...this.position };
  }

  setVelocity(x: number, y: number, z: number): void {
    this.velocity = { x, y, z };
  }

  setDopplerLevel(level: number): void {
    this.dopplerLevel = Math.max(0, level);
  }

  setConeAngles(inner: number, outer: number, outerGain: number): void {
    this.coneInnerAngle = inner;
    this.coneOuterAngle = outer;
    this.coneOuterGain = outerGain;
  }

  isPlaying(): boolean {
    return this.state === AudioState.Playing;
  }

  isPaused(): boolean {
    return this.state === AudioState.Paused;
  }

  isStopped(): boolean {
    return this.state === AudioState.Stopped;
  }

  clone(): AudioSource {
    const clone = new AudioSource(this.id);
    clone.clip = this.clip;
    clone.volume = this.volume;
    clone.pitch = this.pitch;
    clone.loop = this.loop;
    clone.priority = this.priority;
    clone.mute = this.mute;
    clone.spatialBlend = this.spatialBlend;
    clone.minDistance = this.minDistance;
    clone.maxDistance = this.maxDistance;
    clone.position = { ...this.position };
    clone.velocity = { ...this.velocity };
    clone.dopplerLevel = this.dopplerLevel;
    clone.coneInnerAngle = this.coneInnerAngle;
    clone.coneOuterAngle = this.coneOuterAngle;
    clone.coneOuterGain = this.coneOuterGain;
    return clone;
  }
}
