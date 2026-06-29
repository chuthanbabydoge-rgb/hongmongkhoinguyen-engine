import { AnimationClip } from "./AnimationClip.js";
import { Skeleton } from "./Skeleton.js";
import { Avatar } from "./Avatar.js";
import { AnimationPose } from "./AnimationPose.js";
import { AnimationManager } from "./AnimationManager.js";

export class AnimationContext {
  private name: string;
  private activeClip: AnimationClip | null = null;
  private skeleton: Skeleton | null = null;
  private avatar: Avatar | null = null;
  private currentPose: AnimationPose | null = null;
  private time: number = 0;
  private deltaTime: number = 0;
  private manager: AnimationManager;

  constructor(name: string) {
    this.name = name;
    this.manager = AnimationManager.getInstance();
  }

  getName(): string {
    return this.name;
  }

  setActiveClip(clip: AnimationClip | null): void {
    this.activeClip = clip;
  }

  getActiveClip(): AnimationClip | null {
    return this.activeClip;
  }

  setSkeleton(skeleton: Skeleton | null): void {
    this.skeleton = skeleton;
  }

  getSkeleton(): Skeleton | null {
    return this.skeleton;
  }

  setAvatar(avatar: Avatar | null): void {
    this.avatar = avatar;
  }

  getAvatar(): Avatar | null {
    return this.avatar;
  }

  setCurrentPose(pose: AnimationPose | null): void {
    this.currentPose = pose;
  }

  getCurrentPose(): AnimationPose | null {
    return this.currentPose;
  }

  setTime(time: number): void {
    this.time = Math.max(0, time);
  }

  getTime(): number {
    return this.time;
  }

  setDeltaTime(deltaTime: number): void {
    this.deltaTime = Math.max(0, deltaTime);
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  update(deltaTime: number): void {
    this.deltaTime = deltaTime;
    this.time += deltaTime;

    if (this.activeClip && this.skeleton) {
      this.currentPose = new AnimationPose();
    }
  }

  reset(): void {
    this.time = 0;
    this.deltaTime = 0;
    this.currentPose = null;
  }

  isValid(): boolean {
    return this.activeClip !== null && this.skeleton !== null;
  }

  clone(): AnimationContext {
    const clone = new AnimationContext(this.name);
    clone.activeClip = this.activeClip ? this.activeClip.clone() : null;
    clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
    clone.avatar = this.avatar ? this.avatar.clone() : null;
    clone.currentPose = this.currentPose ? this.currentPose.clone() : null;
    clone.time = this.time;
    clone.deltaTime = this.deltaTime;
    return clone;
  }
}
