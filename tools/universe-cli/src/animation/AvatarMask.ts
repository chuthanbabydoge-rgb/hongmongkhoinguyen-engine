export class AvatarMask {
  private name: string;
  private boneWeights: Map<string, number> = new Map();
  private humanBodyParts: Map<HumanBodyPart, number> = new Map();

  constructor(name: string) {
    this.name = name;
    this.initializeDefaultWeights();
  }

  private initializeDefaultWeights(): void {
    for (const part of Object.values(HumanBodyPart)) {
      this.humanBodyParts.set(part, 1.0);
    }
  }

  getName(): string {
    return this.name;
  }

  setBoneWeight(boneName: string, weight: number): void {
    this.boneWeights.set(boneName, Math.max(0, Math.min(1, weight)));
  }

  getBoneWeight(boneName: string): number {
    return this.boneWeights.get(boneName) || 1.0;
  }

  setHumanBodyPartWeight(part: HumanBodyPart, weight: number): void {
    this.humanBodyParts.set(part, Math.max(0, Math.min(1, weight)));
  }

  getHumanBodyPartWeight(part: HumanBodyPart): number {
    return this.humanBodyParts.get(part) || 1.0;
  }

  setAllWeights(weight: number): void {
    const clampedWeight = Math.max(0, Math.min(1, weight));
    for (const part of Object.values(HumanBodyPart)) {
      this.humanBodyParts.set(part, clampedWeight);
    }
    for (const bone of this.boneWeights.keys()) {
      this.boneWeights.set(bone, clampedWeight);
    }
  }

  getBoneWeights(): Map<string, number> {
    return new Map(this.boneWeights);
  }

  getHumanBodyPartWeights(): Map<HumanBodyPart, number> {
    return new Map(this.humanBodyParts);
  }

  clone(): AvatarMask {
    const clone = new AvatarMask(this.name);
    clone.boneWeights = new Map(this.boneWeights);
    clone.humanBodyParts = new Map(this.humanBodyParts);
    return clone;
  }
}

export enum HumanBodyPart {
  Root = "root",
  Hips = "hips",
  LeftLeg = "left_leg",
  RightLeg = "right_leg",
  LeftArm = "left_arm",
  RightArm = "right_arm",
  Head = "head",
  LeftFoot = "left_foot",
  RightFoot = "right_foot",
  LeftHand = "left_hand",
  RightHand = "right_hand",
  Spine = "spine",
  Chest = "chest",
  UpperChest = "upper_chest",
  Neck = "neck",
  LeftShoulder = "left_shoulder",
  RightShoulder = "right_shoulder",
  LeftUpLeg = "left_up_leg",
  RightUpLeg = "right_up_leg",
  LeftLowerLeg = "left_lower_leg",
  RightLowerLeg = "right_lower_leg",
  LeftUpperArm = "left_upper_arm",
  RightUpperArm = "right_upper_arm",
  LeftLowerArm = "left_lower_arm",
  RightLowerArm = "right_lower_arm"
}
