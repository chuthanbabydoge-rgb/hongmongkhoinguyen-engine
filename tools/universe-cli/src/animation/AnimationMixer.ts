import { AnimationClip } from "./AnimationClip.js";
import { AnimationPose, BoneTransform } from "./AnimationPose.js";

export enum BlendMode {
  CrossFade = "cross_fade",
  Blend = "blend",
  LayerBlend = "layer_blend",
  AdditiveBlend = "additive_blend",
  WeightBlend = "weight_blend"
}

export class AnimationMixer {
  private currentClip: AnimationClip | null = null;
  private targetClip: AnimationClip | null = null;
  private blendWeight: number = 0;
  private blendDuration: number = 0.25;
  private blendTime: number = 0;
  private blendMode: BlendMode;

  constructor(blendMode: BlendMode = BlendMode.CrossFade) {
    this.blendMode = blendMode;
  }

  setCurrentClip(clip: AnimationClip | null): void {
    this.currentClip = clip;
  }

  getCurrentClip(): AnimationClip | null {
    return this.currentClip;
  }

  setTargetClip(clip: AnimationClip | null): void {
    this.targetClip = clip;
  }

  getTargetClip(): AnimationClip | null {
    return this.targetClip;
  }

  setBlendWeight(weight: number): void {
    this.blendWeight = Math.max(0, Math.min(1, weight));
  }

  getBlendWeight(): number {
    return this.blendWeight;
  }

  setBlendDuration(duration: number): void {
    this.blendDuration = Math.max(0, duration);
  }

  getBlendDuration(): number {
    return this.blendDuration;
  }

  setBlendMode(mode: BlendMode): void {
    this.blendMode = mode;
  }

  getBlendMode(): BlendMode {
    return this.blendMode;
  }

  crossFade(targetClip: AnimationClip, duration: number): void {
    this.targetClip = targetClip;
    this.blendDuration = duration;
    this.blendTime = 0;
    this.blendMode = BlendMode.CrossFade;
  }

  blend(clip1: AnimationClip, clip2: AnimationClip, weight: number): AnimationPose | null {
    const pose1 = new AnimationPose();
    const pose2 = new AnimationPose();
    
    return this.blendPoses(pose1, pose2, weight);
  }

  layerBlend(basePose: AnimationPose, layerPose: AnimationPose, weight: number): AnimationPose {
    return this.blendPoses(basePose, layerPose, weight);
  }

  additiveBlend(basePose: AnimationPose, additivePose: AnimationPose, weight: number): AnimationPose {
    const result = basePose.clone();
    
    for (const [boneName, additiveTransform] of additivePose.getBoneTransforms()) {
      const baseTransform = basePose.getBoneTransform(boneName);
      if (baseTransform) {
        const blended = new BoneTransform();
        blended.position = {
          x: baseTransform.position.x + additiveTransform.position.x * weight,
          y: baseTransform.position.y + additiveTransform.position.y * weight,
          z: baseTransform.position.z + additiveTransform.position.z * weight
        };
        blended.rotation = baseTransform.rotation;
        blended.scale = baseTransform.scale;
        result.setBoneTransform(boneName, blended);
      }
    }

    return result;
  }

  update(deltaTime: number): AnimationPose | null {
    if (!this.currentClip) {
      return null;
    }

    if (this.targetClip && this.blendTime < this.blendDuration) {
      this.blendTime += deltaTime;
      this.blendWeight = Math.min(1, this.blendTime / this.blendDuration);
    }

    if (this.blendWeight >= 1 && this.targetClip) {
      this.currentClip = this.targetClip;
      this.targetClip = null;
      this.blendWeight = 0;
      this.blendTime = 0;
    }

    switch (this.blendMode) {
      case BlendMode.CrossFade:
        return this.crossFadeUpdate(deltaTime);
      case BlendMode.Blend:
        return this.blendUpdate(deltaTime);
      case BlendMode.LayerBlend:
        return this.layerBlendUpdate(deltaTime);
      case BlendMode.AdditiveBlend:
        return this.additiveBlendUpdate(deltaTime);
      case BlendMode.WeightBlend:
        return this.weightBlendUpdate(deltaTime);
      default:
        return new AnimationPose();
    }
  }

  private crossFadeUpdate(deltaTime: number): AnimationPose | null {
    if (!this.targetClip) {
      return new AnimationPose();
    }

    const pose1 = new AnimationPose();
    const pose2 = new AnimationPose();
    
    return this.blendPoses(pose1, pose2, this.blendWeight);
  }

  private blendUpdate(deltaTime: number): AnimationPose | null {
    return this.crossFadeUpdate(deltaTime);
  }

  private layerBlendUpdate(deltaTime: number): AnimationPose | null {
    return this.crossFadeUpdate(deltaTime);
  }

  private additiveBlendUpdate(deltaTime: number): AnimationPose | null {
    if (!this.targetClip) {
      return new AnimationPose();
    }

    const pose1 = new AnimationPose();
    const pose2 = new AnimationPose();
    
    return this.additiveBlend(pose1, pose2, this.blendWeight);
  }

  private weightBlendUpdate(deltaTime: number): AnimationPose | null {
    return this.crossFadeUpdate(deltaTime);
  }

  private blendPoses(pose1: AnimationPose, pose2: AnimationPose, weight: number): AnimationPose {
    return pose1.blend(pose2, weight);
  }

  isBlending(): boolean {
    return this.targetClip !== null && this.blendTime < this.blendDuration;
  }

  getBlendProgress(): number {
    return this.blendDuration > 0 ? this.blendTime / this.blendDuration : 1;
  }

  reset(): void {
    this.targetClip = null;
    this.blendWeight = 0;
    this.blendTime = 0;
  }

  clone(): AnimationMixer {
    const clone = new AnimationMixer(this.blendMode);
    clone.currentClip = this.currentClip ? this.currentClip.clone() : null;
    clone.targetClip = this.targetClip ? this.targetClip.clone() : null;
    clone.blendWeight = this.blendWeight;
    clone.blendDuration = this.blendDuration;
    clone.blendTime = this.blendTime;
    return clone;
  }
}
