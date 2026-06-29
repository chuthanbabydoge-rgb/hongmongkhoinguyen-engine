import { EventEmitter } from "events";
import { AnimationClip } from "./AnimationClip.js";
import { AnimationMixer, BlendMode } from "./AnimationMixer.js";
import { AnimationPose, BoneTransform } from "./AnimationPose.js";

export class AnimationPlayer extends EventEmitter {
  private clip: AnimationClip | null = null;
  private mixer: AnimationMixer;
  private isPlaying: boolean = false;
  private isPaused: boolean = false;
  private time: number = 0;
  private playbackSpeed: number = 1.0;
  private loop: boolean = true;
  private currentPose: AnimationPose | null = null;

  constructor() {
    super();
    this.mixer = new AnimationMixer();
  }

  setClip(clip: AnimationClip): void {
    this.clip = clip;
    this.mixer.setCurrentClip(clip);
    this.time = 0;
    this.currentPose = new AnimationPose();
  }

  getClip(): AnimationClip | null {
    return this.clip;
  }

  play(): void {
    if (!this.clip) {
      return;
    }
    this.isPlaying = true;
    this.isPaused = false;
    this.emit("play");
  }

  pause(): void {
    this.isPaused = true;
    this.emit("pause");
  }

  resume(): void {
    this.isPaused = false;
    this.emit("resume");
  }

  stop(): void {
    this.isPlaying = false;
    this.isPaused = false;
    this.time = 0;
    this.mixer.reset();
    this.emit("stop");
  }

  crossFade(clip: AnimationClip, duration: number): void {
    this.mixer.crossFade(clip, duration);
    this.emit("crossFade", { clip, duration });
  }

  blend(clip1: AnimationClip, clip2: AnimationClip, weight: number): void {
    const pose = this.mixer.blend(clip1, clip2, weight);
    if (pose) {
      this.currentPose = pose;
    }
  }

  setPlaybackSpeed(speed: number): void {
    this.playbackSpeed = Math.max(0, speed);
  }

  getPlaybackSpeed(): number {
    return this.playbackSpeed;
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
  }

  shouldLoop(): boolean {
    return this.loop;
  }

  setTime(time: number): void {
    this.time = Math.max(0, time);
  }

  getTime(): number {
    return this.time;
  }

  getNormalizedTime(): number {
    if (!this.clip) {
      return 0;
    }
    return this.clip.duration > 0 ? this.time / this.clip.duration : 0;
  }

  getCurrentPose(): AnimationPose | null {
    return this.currentPose;
  }

  isPlayingAnimation(): boolean {
    return this.isPlaying && !this.isPaused;
  }

  isPausedAnimation(): boolean {
    return this.isPaused;
  }

  update(deltaTime: number): void {
    if (!this.isPlaying || this.isPaused || !this.clip) {
      return;
    }

    this.time += deltaTime * this.playbackSpeed;

    if (this.time >= this.clip.duration) {
      if (this.loop) {
        this.time = this.time % this.clip.duration;
      } else {
        this.time = this.clip.duration;
        this.isPlaying = false;
        this.emit("complete");
      }
    }

    this.currentPose = this.mixer.update(deltaTime);
    
    if (!this.currentPose) {
      this.currentPose = new AnimationPose();
    }

    this.emit("update", { time: this.time, pose: this.currentPose });
  }

  setBlendMode(mode: BlendMode): void {
    this.mixer.setBlendMode(mode);
  }

  getBlendMode(): BlendMode {
    return this.mixer.getBlendMode();
  }

  isBlending(): boolean {
    return this.mixer.isBlending();
  }

  getBlendProgress(): number {
    return this.mixer.getBlendProgress();
  }

  clone(): AnimationPlayer {
    const clone = new AnimationPlayer();
    clone.clip = this.clip ? this.clip.clone() : null;
    clone.mixer = this.mixer.clone();
    clone.isPlaying = this.isPlaying;
    clone.isPaused = this.isPaused;
    clone.time = this.time;
    clone.playbackSpeed = this.playbackSpeed;
    clone.loop = this.loop;
    clone.currentPose = this.currentPose ? this.currentPose.clone() : null;
    return clone;
  }
}
