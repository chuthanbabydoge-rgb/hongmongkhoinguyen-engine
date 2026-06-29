import { Skeleton } from "./Skeleton.js";
import { Avatar, AvatarType } from "./Avatar.js";
import { AnimationPose } from "./AnimationPose.js";
import { Vector3, Quaternion } from "./Bone.js";

export enum RetargetingMode {
  Humanoid = "humanoid",
  Creature = "creature",
  ScaleCompensation = "scale_compensation",
  BoneMapping = "bone_mapping",
  PoseMatching = "pose_matching"
}

export class AnimationRetarget {
  private sourceSkeleton: Skeleton | null = null;
  private targetSkeleton: Skeleton | null = null;
  private mode: RetargetingMode;
  private boneMapping: Map<string, string> = new Map();
  private scaleCompensation: boolean = true;

  constructor(mode: RetargetingMode = RetargetingMode.Humanoid) {
    this.mode = mode;
  }

  setSourceSkeleton(skeleton: Skeleton): void {
    this.sourceSkeleton = skeleton;
  }

  getSourceSkeleton(): Skeleton | null {
    return this.sourceSkeleton;
  }

  setTargetSkeleton(skeleton: Skeleton): void {
    this.targetSkeleton = skeleton;
  }

  getTargetSkeleton(): Skeleton | null {
    return this.targetSkeleton;
  }

  setMode(mode: RetargetingMode): void {
    this.mode = mode;
  }

  getMode(): RetargetingMode {
    return this.mode;
  }

  setBoneMapping(sourceBone: string, targetBone: string): void {
    this.boneMapping.set(sourceBone, targetBone);
  }

  getBoneMapping(sourceBone: string): string | undefined {
    return this.boneMapping.get(sourceBone);
  }

  removeBoneMapping(sourceBone: string): void {
    this.boneMapping.delete(sourceBone);
  }

  getBoneMappings(): Map<string, string> {
    return new Map(this.boneMapping);
  }

  setScaleCompensation(enabled: boolean): void {
    this.scaleCompensation = enabled;
  }

  hasScaleCompensation(): boolean {
    return this.scaleCompensation;
  }

  retargetPose(sourcePose: AnimationPose): AnimationPose | null {
    if (!this.sourceSkeleton || !this.targetSkeleton) {
      return null;
    }

    const targetPose = new AnimationPose();

    for (const sourceBone of this.sourceSkeleton.getBones()) {
      const targetBoneName = this.boneMapping.get(sourceBone.name) || sourceBone.name;
      const targetBone = this.targetSkeleton.getBone(targetBoneName);

      if (targetBone) {
        const sourceTransform = sourcePose.getBoneTransform(sourceBone.name);
        if (sourceTransform) {
          const retargetedTransform = this.retargetTransform(sourceTransform, sourceBone, targetBone);
          targetPose.setBoneTransform(targetBoneName, retargetedTransform);
        }
      }
    }

    return targetPose;
  }

  private retargetTransform(sourceTransform: any, sourceBone: any, targetBone: any): any {
    const boneTransform = {
      position: { ...sourceTransform.position },
      rotation: { ...sourceTransform.rotation },
      scale: { ...sourceTransform.scale }
    };

    if (this.scaleCompensation) {
      const sourceScale = sourceBone.scale;
      const targetScale = targetBone.scale;
      
      boneTransform.position.x *= targetScale.x / sourceScale.x;
      boneTransform.position.y *= targetScale.y / sourceScale.y;
      boneTransform.position.z *= targetScale.z / sourceScale.z;
    }

    return boneTransform;
  }

  autoGenerateBoneMapping(): void {
    if (!this.sourceSkeleton || !this.targetSkeleton) {
      return;
    }

    this.boneMapping.clear();

    for (const sourceBone of this.sourceSkeleton.getBones()) {
      const targetBone = this.targetSkeleton.getBone(sourceBone.name);
      if (targetBone) {
        this.boneMapping.set(sourceBone.name, targetBone.name);
      }
    }
  }

  clone(): AnimationRetarget {
    const clone = new AnimationRetarget(this.mode);
    clone.sourceSkeleton = this.sourceSkeleton ? this.sourceSkeleton.clone() : null;
    clone.targetSkeleton = this.targetSkeleton ? this.targetSkeleton.clone() : null;
    clone.boneMapping = new Map(this.boneMapping);
    clone.scaleCompensation = this.scaleCompensation;
    return clone;
  }
}
