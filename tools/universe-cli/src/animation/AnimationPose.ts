export class AnimationPose {
  private boneTransforms: Map<string, BoneTransform> = new Map();
  private rootTransform: BoneTransform;
  private timestamp: number;

  constructor() {
    this.rootTransform = new BoneTransform();
    this.timestamp = 0;
  }

  setBoneTransform(boneName: string, transform: number | BoneTransform): void {
    if (typeof transform === "number") {
      const boneTransform = new BoneTransform();
      boneTransform.position = { x: 0, y: 0, z: 0 };
      boneTransform.rotation = { x: 0, y: 0, z: 0, w: 1 };
      boneTransform.scale = { x: 1, y: 1, z: 1 };
      this.boneTransforms.set(boneName, boneTransform);
    } else {
      this.boneTransforms.set(boneName, transform);
    }
  }

  getBoneTransform(boneName: string): BoneTransform | undefined {
    return this.boneTransforms.get(boneName);
  }

  removeBoneTransform(boneName: string): void {
    this.boneTransforms.delete(boneName);
  }

  getBoneTransforms(): Map<string, BoneTransform> {
    return new Map(this.boneTransforms);
  }

  setRootTransform(transform: BoneTransform): void {
    this.rootTransform = transform;
  }

  getRootTransform(): BoneTransform {
    return this.rootTransform;
  }

  setTimestamp(time: number): void {
    this.timestamp = time;
  }

  getTimestamp(): number {
    return this.timestamp;
  }

  blend(other: AnimationPose, weight: number): AnimationPose {
    const result = new AnimationPose();
    
    for (const [boneName, transform] of this.boneTransforms) {
      const otherTransform = other.getBoneTransform(boneName);
      if (otherTransform) {
        result.setBoneTransform(boneName, this.blendTransforms(transform, otherTransform, weight));
      } else {
        result.setBoneTransform(boneName, transform.clone());
      }
    }

    for (const [boneName, transform] of other.boneTransforms) {
      if (!this.boneTransforms.has(boneName)) {
        result.setBoneTransform(boneName, transform.clone());
      }
    }

    result.setRootTransform(this.blendTransforms(this.rootTransform, other.rootTransform, weight));
    return result;
  }

  private blendTransforms(t1: BoneTransform, t2: BoneTransform, weight: number): BoneTransform {
    const result = new BoneTransform();
    result.position = this.lerpVector3(t1.position, t2.position, weight);
    result.rotation = this.slerpQuaternion(t1.rotation, t2.rotation, weight);
    result.scale = this.lerpVector3(t1.scale, t2.scale, weight);
    return result;
  }

  private lerpVector3(v1: Vector3, v2: Vector3, t: number): Vector3 {
    return {
      x: v1.x + (v2.x - v1.x) * t,
      y: v1.y + (v2.y - v1.y) * t,
      z: v1.z + (v2.z - v1.z) * t
    };
  }

  private slerpQuaternion(q1: Quaternion, q2: Quaternion, t: number): Quaternion {
    const dot = q1.x * q2.x + q1.y * q2.y + q1.z * q2.z + q1.w * q2.w;
    
    if (dot < 0) {
      q2 = { x: -q2.x, y: -q2.y, z: -q2.z, w: -q2.w };
    }

    const angle = Math.acos(Math.min(1, Math.abs(dot)));
    if (angle < 0.001) {
      return q1;
    }

    const sinAngle = Math.sin(angle);
    const t1 = Math.sin((1 - t) * angle) / sinAngle;
    const t2 = Math.sin(t * angle) / sinAngle;

    return {
      x: q1.x * t1 + q2.x * t2,
      y: q1.y * t1 + q2.y * t2,
      z: q1.z * t1 + q2.z * t2,
      w: q1.w * t1 + q2.w * t2
    };
  }

  clone(): AnimationPose {
    const clone = new AnimationPose();
    for (const [boneName, transform] of this.boneTransforms) {
      clone.setBoneTransform(boneName, transform.clone());
    }
    clone.setRootTransform(this.rootTransform.clone());
    clone.setTimestamp(this.timestamp);
    return clone;
  }
}

export class BoneTransform {
  position: Vector3;
  rotation: Quaternion;
  scale: Vector3;

  constructor() {
    this.position = { x: 0, y: 0, z: 0 };
    this.rotation = { x: 0, y: 0, z: 0, w: 1 };
    this.scale = { x: 1, y: 1, z: 1 };
  }

  clone(): BoneTransform {
    const clone = new BoneTransform();
    clone.position = { ...this.position };
    clone.rotation = { ...this.rotation };
    clone.scale = { ...this.scale };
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
