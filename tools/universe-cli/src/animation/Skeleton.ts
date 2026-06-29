import { Bone } from "./Bone.js";
import { BoneHierarchy } from "./BoneHierarchy.js";
import { Avatar } from "./Avatar.js";

export class Skeleton {
  private name: string;
  private bones: Map<string, Bone> = new Map();
  private hierarchy: BoneHierarchy;
  private avatar: Avatar | null = null;
  private bindPose: Map<string, BoneTransform> = new Map();

  constructor(name: string) {
    this.name = name;
    this.hierarchy = new BoneHierarchy();
  }

  getName(): string {
    return this.name;
  }

  addBone(bone: Bone): void {
    this.bones.set(bone.name, bone);
    this.hierarchy.addBone(bone.name, bone.parentName);
  }

  removeBone(boneName: string): void {
    this.bones.delete(boneName);
    this.hierarchy.removeBone(boneName);
  }

  getBone(boneName: string): Bone | undefined {
    return this.bones.get(boneName);
  }

  getBones(): Bone[] {
    return Array.from(this.bones.values());
  }

  getBoneCount(): number {
    return this.bones.size;
  }

  setHierarchy(hierarchy: BoneHierarchy): void {
    this.hierarchy = hierarchy;
  }

  getHierarchy(): BoneHierarchy {
    return this.hierarchy;
  }

  setAvatar(avatar: Avatar): void {
    this.avatar = avatar;
  }

  getAvatar(): Avatar | null {
    return this.avatar;
  }

  setBindPose(boneName: string, transform: BoneTransform): void {
    this.bindPose.set(boneName, transform);
  }

  getBindPose(boneName: string): BoneTransform | undefined {
    return this.bindPose.get(boneName);
  }

  getBindPoses(): Map<string, BoneTransform> {
    return new Map(this.bindPose);
  }

  getBoneIndex(boneName: string): number {
    const bones = Array.from(this.bones.keys());
    return bones.indexOf(boneName);
  }

  getBoneName(index: number): string | undefined {
    const bones = Array.from(this.bones.keys());
    return bones[index];
  }

  clone(): Skeleton {
    const clone = new Skeleton(this.name);
    for (const bone of this.bones.values()) {
      clone.addBone(bone.clone());
    }
    clone.hierarchy = this.hierarchy.clone();
    clone.avatar = this.avatar ? this.avatar.clone() : null;
    clone.bindPose = new Map(this.bindPose);
    return clone;
  }
}

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}

export interface BoneTransform {
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;
}
