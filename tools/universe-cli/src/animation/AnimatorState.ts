import { AnimationClip } from "./AnimationClip.js";

export enum AnimatorStateType {
  Idle = "idle",
  Walk = "walk",
  Run = "run",
  Sprint = "sprint",
  Jump = "jump",
  Fall = "fall",
  Land = "land",
  Attack = "attack",
  Hit = "hit",
  Death = "death",
  Custom = "custom"
}

export class AnimatorState {
  name: string;
  type: AnimatorStateType;
  motion: AnimationClip | null;
  speed: number;
  speedMultiplier: number;
  mirror: boolean;
  cycleOffset: number;
  footIK: boolean;
  writeDefaultValues: boolean;

  constructor(name: string, type: AnimatorStateType) {
    this.name = name;
    this.type = type;
    this.motion = null;
    this.speed = 1.0;
    this.speedMultiplier = 1.0;
    this.mirror = false;
    this.cycleOffset = 0.0;
    this.footIK = true;
    this.writeDefaultValues = true;
  }

  setMotion(clip: AnimationClip | null): void {
    this.motion = clip;
  }

  getMotion(): AnimationClip | null {
    return this.motion;
  }

  setSpeed(speed: number): void {
    this.speed = Math.max(0, speed);
  }

  getSpeed(): number {
    return this.speed;
  }

  setSpeedMultiplier(multiplier: number): void {
    this.speedMultiplier = Math.max(0, multiplier);
  }

  getSpeedMultiplier(): number {
    return this.speedMultiplier;
  }

  setMirror(mirror: boolean): void {
    this.mirror = mirror;
  }

  isMirrored(): boolean {
    return this.mirror;
  }

  setCycleOffset(offset: number): void {
    this.cycleOffset = offset;
  }

  getCycleOffset(): number {
    return this.cycleOffset;
  }

  setFootIK(enabled: boolean): void {
    this.footIK = enabled;
  }

  hasFootIK(): boolean {
    return this.footIK;
  }

  setWriteDefaultValues(write: boolean): void {
    this.writeDefaultValues = write;
  }

  shouldWriteDefaultValues(): boolean {
    return this.writeDefaultValues;
  }

  getEffectiveSpeed(): number {
    return this.speed * this.speedMultiplier;
  }

  clone(): AnimatorState {
    const clone = new AnimatorState(this.name, this.type);
    clone.motion = this.motion ? this.motion.clone() : null;
    clone.speed = this.speed;
    clone.speedMultiplier = this.speedMultiplier;
    clone.mirror = this.mirror;
    clone.cycleOffset = this.cycleOffset;
    clone.footIK = this.footIK;
    clone.writeDefaultValues = this.writeDefaultValues;
    return clone;
  }
}
