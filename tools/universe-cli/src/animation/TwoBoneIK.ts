import { IKSolver, IKType } from "./IKSolver.js";
import { Skeleton } from "./Skeleton.js";
import { Vector3 } from "./Bone.js";

export class TwoBoneIK extends IKSolver {
  private targetRotation: { x: number; y: number; z: number; w: number } = { x: 0, y: 0, z: 0, w: 1 };
  private hint: Vector3 = { x: 0, y: 0, z: 0 };
  private maintainTargetRotation: boolean = false;

  constructor() {
    super(IKType.TwoBone);
  }

  setTargetRotation(x: number, y: number, z: number, w: number): void {
    this.targetRotation = { x, y, z, w };
  }

  getTargetRotation(): { x: number; y: number; z: number; w: number } {
    return { ...this.targetRotation };
  }

  setHint(x: number, y: number, z: number): void {
    this.hint = { x, y, z };
  }

  getHint(): Vector3 {
    return { ...this.hint };
  }

  setMaintainTargetRotation(maintain: boolean): void {
    this.maintainTargetRotation = maintain;
  }

  shouldMaintainTargetRotation(): boolean {
    return this.maintainTargetRotation;
  }

  solve(): boolean {
    if (!this.skeleton || this.chain.length < 3) {
      return false;
    }

    const rootBone = this.skeleton.getBone(this.chain[0]);
    const midBone = this.skeleton.getBone(this.chain[1]);
    const tipBone = this.skeleton.getBone(this.chain[2]);

    if (!rootBone || !midBone || !tipBone) {
      return false;
    }

    const upperArmLength = this.distance(rootBone.position, midBone.position);
    const lowerArmLength = this.distance(midBone.position, tipBone.position);
    const targetDistance = this.distance(rootBone.position, this.target);

    if (targetDistance > upperArmLength + lowerArmLength) {
      this.stretchToTarget(rootBone, midBone, tipBone, upperArmLength, lowerArmLength);
    } else if (targetDistance < Math.abs(upperArmLength - lowerArmLength)) {
      this.foldToTarget(rootBone, midBone, tipBone, upperArmLength, lowerArmLength);
    } else {
      this.solveTriangle(rootBone, midBone, tipBone, upperArmLength, lowerArmLength);
    }

    if (this.maintainTargetRotation) {
      tipBone.rotation = { ...this.targetRotation };
    }

    return true;
  }

  private stretchToTarget(root: any, mid: any, tip: any, upperLen: number, lowerLen: number): void {
    const direction = this.normalize(this.subtract(this.target, root.position));
    mid.position = this.add(root.position, this.scale(direction, upperLen));
    tip.position = this.add(mid.position, this.scale(direction, lowerLen));
  }

  private foldToTarget(root: any, mid: any, tip: any, upperLen: number, lowerLen: number): void {
    const direction = this.normalize(this.subtract(this.target, root.position));
    const totalLen = upperLen + lowerLen;
    const foldLen = Math.abs(upperLen - lowerLen);
    
    mid.position = this.add(root.position, this.scale(direction, foldLen));
    tip.position = this.add(mid.position, this.scale(direction, totalLen - foldLen));
  }

  private solveTriangle(root: any, mid: any, tip: any, upperLen: number, lowerLen: number): void {
    const targetDistance = this.distance(root.position, this.target);
    
    const cosAngle = (upperLen * upperLen + targetDistance * targetDistance - lowerLen * lowerLen) / (2 * upperLen * targetDistance);
    const clampedCos = Math.max(-1, Math.min(1, cosAngle));
    const angle = Math.acos(clampedCos);

    const toTarget = this.normalize(this.subtract(this.target, root.position));
    const toHint = this.normalize(this.subtract(this.hint, root.position));
    
    const cross = this.crossProduct(toTarget, toHint);
    const crossNorm = this.normalize(cross);
    
    const rotationAxis = this.crossProduct(toTarget, crossNorm);
    const rotationAngle = angle * Math.sign(this.dotProduct(cross, rotationAxis));

    mid.position = this.add(root.position, this.scale(this.rotateVector(toTarget, rotationAxis, rotationAngle), upperLen));
    
    const toTip = this.normalize(this.subtract(this.target, mid.position));
    tip.position = this.add(mid.position, this.scale(toTip, lowerLen));
  }

  private distance(v1: Vector3, v2: Vector3): number {
    const dx = v2.x - v1.x;
    const dy = v2.y - v1.y;
    const dz = v2.z - v1.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  private subtract(v1: Vector3, v2: Vector3): Vector3 {
    return { x: v1.x - v2.x, y: v1.y - v2.y, z: v1.z - v2.z };
  }

  private add(v1: Vector3, v2: Vector3): Vector3 {
    return { x: v1.x + v2.x, y: v1.y + v2.y, z: v1.z + v2.z };
  }

  private scale(v: Vector3, scalar: number): Vector3 {
    return { x: v.x * scalar, y: v.y * scalar, z: v.z * scalar };
  }

  private normalize(v: Vector3): Vector3 {
    const length = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
    if (length === 0) {
      return { x: 0, y: 0, z: 0 };
    }
    return { x: v.x / length, y: v.y / length, z: v.z / length };
  }

  private crossProduct(v1: Vector3, v2: Vector3): Vector3 {
    return {
      x: v1.y * v2.z - v1.z * v2.y,
      y: v1.z * v2.x - v1.x * v2.z,
      z: v1.x * v2.y - v1.y * v2.x
    };
  }

  private dotProduct(v1: Vector3, v2: Vector3): number {
    return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
  }

  private rotateVector(v: Vector3, axis: Vector3, angle: number): Vector3 {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const dot = this.dotProduct(v, axis);
    const cross = this.crossProduct(axis, v);

    return {
      x: v.x * cos + cross.x * sin + axis.x * dot * (1 - cos),
      y: v.y * cos + cross.y * sin + axis.y * dot * (1 - cos),
      z: v.z * cos + cross.z * sin + axis.z * dot * (1 - cos)
    };
  }

  clone(): TwoBoneIK {
    const clone = new TwoBoneIK();
    clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
    clone.target = { ...this.target };
    clone.poleVector = { ...this.poleVector };
    clone.chain = [...this.chain];
    clone.iterations = this.iterations;
    clone.tolerance = this.tolerance;
    clone.targetRotation = { ...this.targetRotation };
    clone.hint = { ...this.hint };
    clone.maintainTargetRotation = this.maintainTargetRotation;
    return clone;
  }
}
