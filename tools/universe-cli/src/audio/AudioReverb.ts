import { AudioEffect, EffectType } from "./AudioEffect.js";

export class AudioReverb extends AudioEffect {
  private roomSize: number;
  private damping: number;
  private wetLevel: number;
  private dryLevel: number;
  private width: number;
  private freezeMode: boolean;

  constructor() {
    super(EffectType.Reverb);
    this.roomSize = 0.5;
    this.damping = 0.5;
    this.wetLevel = 0.3;
    this.dryLevel = 0.7;
    this.width = 1.0;
    this.freezeMode = false;
  }

  setRoomSize(size: number): void {
    this.roomSize = Math.max(0, Math.min(1, size));
  }

  getRoomSize(): number {
    return this.roomSize;
  }

  setDamping(damping: number): void {
    this.damping = Math.max(0, Math.min(1, damping));
  }

  getDamping(): number {
    return this.damping;
  }

  setWetLevel(level: number): void {
    this.wetLevel = Math.max(0, Math.min(1, level));
  }

  getWetLevel(): number {
    return this.wetLevel;
  }

  setDryLevel(level: number): void {
    this.dryLevel = Math.max(0, Math.min(1, level));
  }

  getDryLevel(): number {
    return this.dryLevel;
  }

  setWidth(width: number): void {
    this.width = Math.max(0, Math.min(1, width));
  }

  getWidth(): number {
    return this.width;
  }

  setFreezeMode(freeze: boolean): void {
    this.freezeMode = freeze;
  }

  isFreezeMode(): boolean {
    return this.freezeMode;
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // Reverb processing implementation
    return input;
  }

  clone(): AudioReverb {
    const clone = new AudioReverb();
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.roomSize = this.roomSize;
    clone.damping = this.damping;
    clone.wetLevel = this.wetLevel;
    clone.dryLevel = this.dryLevel;
    clone.width = this.width;
    clone.freezeMode = this.freezeMode;
    return clone;
  }
}
