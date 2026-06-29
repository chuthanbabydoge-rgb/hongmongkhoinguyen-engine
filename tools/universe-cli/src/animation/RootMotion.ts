import { Vector3, Quaternion } from "./Bone.js";
import { AnimationClip } from "./AnimationClip.js";

export class RootMotion {
  private positionDelta: Vector3;
  private rotationDelta: Quaternion;
  private velocity: Vector3;
  private angularVelocity: number;
  private applyOnY: boolean;

  constructor() {
    this.positionDelta = { x: 0, y: 0, z: 0 };
    this.rotationDelta = { x: 0, y: 0, z: 0, w: 1 };
    this.velocity = { x: 0, y: 0, z: 0 };
    this.angularVelocity = 0;
    this.applyOnY = true;
  }

  setPositionDelta(x: number, y: number, z: number): void {
    this.positionDelta = { x, y, z };
  }

  getPositionDelta(): Vector3 {
    return { ...this.positionDelta };
  }

  setRotationDelta(x: number, y: number, z: number, w: number): void {
    this.rotationDelta = { x, y, z, w };
  }

  getRotationDelta(): Quaternion {
    return { ...this.rotationDelta };
  }

  setVelocity(x: number, y: number, z: number): void {
    this.velocity = { x, y, z };
  }

  getVelocity(): Vector3 {
    return { ...this.velocity };
  }

  setAngularVelocity(angularVelocity: number): void {
    this.angularVelocity = angularVelocity;
  }

  getAngularVelocity(): number {
    return this.angularVelocity;
  }

  setApplyOnY(apply: boolean): void {
    this.applyOnY = apply;
  }

  shouldApplyOnY(): boolean {
    return this.applyOnY;
  }

  applyToPosition(currentPosition: Vector3, deltaTime: number): Vector3 {
    const velocityScale = this.applyOnY ? 1 : 0;
    return {
      x: currentPosition.x + this.velocity.x * deltaTime,
      y: currentPosition.y + this.velocity.y * deltaTime * velocityScale,
      z: currentPosition.z + this.velocity.z * deltaTime
    };
  }

  applyToRotation(currentRotation: Quaternion, deltaTime: number): Quaternion {
    const angle = this.angularVelocity * deltaTime;
    const axis = { x: 0, y: 1, z: 0 };
    
    const rotationQ = {
      x: axis.x * Math.sin(angle / 2),
      y: axis.y * Math.sin(angle / 2),
      z: axis.z * Math.sin(angle / 2),
      w: Math.cos(angle / 2)
    };

    return this.multiplyQuaternions(rotationQ, currentRotation);
  }

  private multiplyQuaternions(q1: Quaternion, q2: Quaternion): Quaternion {
    return {
      x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
      y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
      z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
      w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
    };
  }

  clone(): RootMotion {
    const clone = new RootMotion();
    clone.positionDelta = { ...this.positionDelta };
    clone.rotationDelta = { ...this.rotationDelta };
    clone.velocity = { ...this.velocity };
    clone.angularVelocity = this.angularVelocity;
    clone.applyOnY = this.applyOnY;
    return clone;
  }
}

export class MotionExtractor {
  private clip: AnimationClip | null = null;
  private rootBoneName: string = "Root";

  constructor(clip: AnimationClip | null = null) {
    this.clip = clip;
  }

  setClip(clip: AnimationClip): void {
    this.clip = clip;
  }

  getClip(): AnimationClip | null {
    return this.clip;
  }

  setRootBoneName(name: string): void {
    this.rootBoneName = name;
  }

  getRootBoneName(): string {
    return this.rootBoneName;
  }

  extractRootMotion(time: number, deltaTime: number): RootMotion {
    const rootMotion = new RootMotion();
    
    if (!this.clip) {
      return rootMotion;
    }

    const positionAtStart = this.samplePosition(time);
    const positionAtEnd = this.samplePosition(time + deltaTime);
    const rotationAtStart = this.sampleRotation(time);
    const rotationAtEnd = this.sampleRotation(time + deltaTime);

    const positionDelta = {
      x: positionAtEnd.x - positionAtStart.x,
      y: positionAtEnd.y - positionAtStart.y,
      z: positionAtEnd.z - positionAtStart.z
    };

    rootMotion.setPositionDelta(positionDelta.x, positionDelta.y, positionDelta.z);
    rootMotion.setVelocity(
      positionDelta.x / deltaTime,
      positionDelta.y / deltaTime,
      positionDelta.z / deltaTime
    );

    const rotationDelta = this.quaternionDifference(rotationAtStart, rotationAtEnd);
    rootMotion.setRotationDelta(rotationDelta.x, rotationDelta.y, rotationDelta.z, rotationDelta.w);
    rootMotion.setAngularVelocity(this.quaternionToAngle(rotationDelta) / deltaTime);

    return rootMotion;
  }

  private samplePosition(time: number): Vector3 {
    if (!this.clip) {
      return { x: 0, y: 0, z: 0 };
    }

    const curve = this.clip.getCurve(this.rootBoneName + "_position");
    if (!curve) {
      return { x: 0, y: 0, z: 0 };
    }

    const value = curve.evaluate(time);
    
    if (typeof value === "number") {
      return { x: value, y: 0, z: 0 };
    }

    return value as Vector3;
  }

  private sampleRotation(time: number): Quaternion {
    if (!this.clip) {
      return { x: 0, y: 0, z: 0, w: 1 };
    }

    const curve = this.clip.getCurve(this.rootBoneName + "_rotation");
    if (!curve) {
      return { x: 0, y: 0, z: 0, w: 1 };
    }

    const value = curve.evaluate(time);
    
    if (typeof value === "number") {
      return { x: 0, y: 0, z: 0, w: 1 };
    }

    return value as Quaternion;
  }

  private quaternionDifference(q1: Quaternion, q2: Quaternion): Quaternion {
    const q1Inverse = {
      x: -q1.x,
      y: -q1.y,
      z: -q1.z,
      w: q1.w
    };

    return this.multiplyQuaternions(q2, q1Inverse);
  }

  private quaternionToAngle(q: Quaternion): number {
    return 2 * Math.acos(Math.max(-1, Math.min(1, q.w)));
  }

  private multiplyQuaternions(q1: Quaternion, q2: Quaternion): Quaternion {
    return {
      x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
      y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
      z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
      w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
    };
  }

  clone(): MotionExtractor {
    const clone = new MotionExtractor(this.clip ? this.clip.clone() : null);
    clone.rootBoneName = this.rootBoneName;
    return clone;
  }
}
