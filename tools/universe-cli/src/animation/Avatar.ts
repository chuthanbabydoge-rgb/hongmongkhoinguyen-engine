import { Skeleton } from "./Skeleton.js";

export enum AvatarType {
  Humanoid = "humanoid",
  Creature = "creature",
  Vehicle = "vehicle",
  Custom = "custom"
}

export class Avatar {
  private name: string;
  private type: AvatarType;
  private skeleton: Skeleton | null = null;
  private boneMapping: Map<string, string> = new Map();
  private scaleCompensation: boolean = true;

  constructor(name: string, type: AvatarType = AvatarType.Humanoid) {
    this.name = name;
    this.type = type;
  }

  getName(): string {
    return this.name;
  }

  getType(): AvatarType {
    return this.type;
  }

  setSkeleton(skeleton: Skeleton): void {
    this.skeleton = skeleton;
  }

  getSkeleton(): Skeleton | null {
    return this.skeleton;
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

  clone(): Avatar {
    const clone = new Avatar(this.name, this.type);
    clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
    clone.boneMapping = new Map(this.boneMapping);
    clone.scaleCompensation = this.scaleCompensation;
    return clone;
  }
}
