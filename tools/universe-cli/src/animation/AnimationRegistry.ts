import { Animation } from "./Animation.js";
import { AnimationClip } from "./AnimationClip.js";
import { Skeleton } from "./Skeleton.js";
import { Avatar } from "./Avatar.js";
import { AnimatorController } from "./AnimatorController.js";

export class AnimationRegistry {
  private static instance: AnimationRegistry;
  private animations: Map<string, Animation> = new Map();
  private clips: Map<string, AnimationClip> = new Map();
  private skeletons: Map<string, Skeleton> = new Map();
  private avatars: Map<string, Avatar> = new Map();
  private controllers: Map<string, AnimatorController> = new Map();

  private constructor() {}

  static getInstance(): AnimationRegistry {
    if (!AnimationRegistry.instance) {
      AnimationRegistry.instance = new AnimationRegistry();
    }
    return AnimationRegistry.instance;
  }

  registerAnimation(animation: Animation): void {
    this.animations.set(animation.id, animation);
  }

  unregisterAnimation(id: string): void {
    this.animations.delete(id);
  }

  getAnimation(id: string): Animation | undefined {
    return this.animations.get(id);
  }

  getAllAnimations(): Animation[] {
    return Array.from(this.animations.values());
  }

  registerClip(clip: AnimationClip): void {
    this.clips.set(clip.id, clip);
  }

  unregisterClip(id: string): void {
    this.clips.delete(id);
  }

  getClip(id: string): AnimationClip | undefined {
    return this.clips.get(id);
  }

  getAllClips(): AnimationClip[] {
    return Array.from(this.clips.values());
  }

  registerSkeleton(skeleton: Skeleton): void {
    this.skeletons.set(skeleton.getName(), skeleton);
  }

  unregisterSkeleton(name: string): void {
    this.skeletons.delete(name);
  }

  getSkeleton(name: string): Skeleton | undefined {
    return this.skeletons.get(name);
  }

  getAllSkeletons(): Skeleton[] {
    return Array.from(this.skeletons.values());
  }

  registerAvatar(avatar: Avatar): void {
    this.avatars.set(avatar.getName(), avatar);
  }

  unregisterAvatar(name: string): void {
    this.avatars.delete(name);
  }

  getAvatar(name: string): Avatar | undefined {
    return this.avatars.get(name);
  }

  getAllAvatars(): Avatar[] {
    return Array.from(this.avatars.values());
  }

  registerController(controller: AnimatorController): void {
    const name = "controller_" + Date.now();
    this.controllers.set(name, controller);
  }

  unregisterController(name: string): void {
    this.controllers.delete(name);
  }

  getController(name: string): AnimatorController | undefined {
    return this.controllers.get(name);
  }

  getAllControllers(): AnimatorController[] {
    return Array.from(this.controllers.values());
  }

  clear(): void {
    this.animations.clear();
    this.clips.clear();
    this.skeletons.clear();
    this.avatars.clear();
    this.controllers.clear();
  }

  getStatistics(): RegistryStatistics {
    return {
      animationCount: this.animations.size,
      clipCount: this.clips.size,
      skeletonCount: this.skeletons.size,
      avatarCount: this.avatars.size,
      controllerCount: this.controllers.size
    };
  }
}

export interface RegistryStatistics {
  animationCount: number;
  clipCount: number;
  skeletonCount: number;
  avatarCount: number;
  controllerCount: number;
}
