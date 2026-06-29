import { IKSolver, IKType } from "./IKSolver.js";
import { Skeleton } from "./Skeleton.js";
import { Vector3 } from "./Bone.js";

export class CCD extends IKSolver {
  constructor() {
    super(IKType.CCD);
  }

  solve(): boolean {
    if (!this.skeleton || this.chain.length < 2) {
      return false;
    }

    for (let iteration = 0; iteration < this.getIterations(); iteration++) {
      for (let i = this.chain.length - 2; i >= 0; i--) {
        this.solveJoint(i);
      }

      if (this.checkConvergence()) {
        break;
      }
    }

    return true;
  }

  private solveJoint(jointIndex: number): void {
    if (!this.skeleton) {
      return;
    }

    const jointBone = this.skeleton.getBone(this.chain[jointIndex]);
    const tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);

    if (!jointBone || !tipBone) {
      return;
    }

    const jointToTip = this.subtract(tipBone.position, jointBone.position);
    const jointToTarget = this.subtract(this.target, jointBone.position);

    const currentAngle = this.angleBetween(jointToTip, jointToTarget);
    
    if (currentAngle > this.getTolerance()) {
      const rotationAxis = this.crossProduct(jointToTip, jointToTarget);
      const normalizedAxis = this.normalize(rotationAxis);
      
      jointBone.rotation = this.rotateQuaternion(jointBone.rotation, normalizedAxis, currentAngle);
    }
  }

  private angleBetween(v1: Vector3, v2: Vector3): number {
    const dot = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
    const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y + v1.z * v1.z);
    const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y + v2.z * v2.z);
    
    if (mag1 === 0 || mag2 === 0) {
      return 0;
    }

    const cosAngle = Math.max(-1, Math.min(1, dot / (mag1 * mag2)));
    return Math.acos(cosAngle);
  }

  private crossProduct(v1: Vector3, v2: Vector3): Vector3 {
    return {
      x: v1.y * v2.z - v1.z * v2.y,
      y: v1.z * v2.x - v1.x * v2.z,
      z: v1.x * v2.y - v1.y * v2.x
    };
  }

  private normalize(v: Vector3): Vector3 {
    const length = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
    if (length === 0) {
      return { x: 0, y: 0, z: 0 };
    }
    return { x: v.x / length, y: v.y / length, z: v.z / length };
  }

  private rotateQuaternion(q: { x: number; y: number; z: number; w: number }, axis: Vector3, angle: number): { x: number; y: number; z: number; w: number } {
    const halfAngle = angle / 2;
    const sinHalf = Math.sin(halfAngle);
    
    const rotationQ = {
      x: axis.x * sinHalf,
      y: axis.y * sinHalf,
      z: axis.z * sinHalf,
      w: Math.cos(halfAngle)
    };

    return this.multiplyQuaternions(rotationQ, q);
  }

  private multiplyQuaternions(q1: { x: number; y: number; z: number; w: number }, q2: { x: number; y: number; z: number; w: number }): { x: number; y: number; z: number; w: number } {
    return {
      x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
      y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
      z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
      w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
    };
  }

  private checkConvergence(): boolean {
    if (!this.skeleton) {
      return true;
    }

    const tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
    if (!tipBone) {
      return true;
    }

    const distance = Math.sqrt(
      Math.pow(this.target.x - tipBone.position.x, 2) +
      Math.pow(this.target.y - tipBone.position.y, 2) +
      Math.pow(this.target.z - tipBone.position.z, 2)
    );

    return distance < this.getTolerance();
  }

  private subtract(v1: Vector3, v2: Vector3): Vector3 {
    return { x: v1.x - v2.x, y: v1.y - v2.y, z: v1.z - v2.z };
  }

  clone(): CCD {
    const clone = new CCD();
    clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
    clone.target = { ...this.target };
    clone.poleVector = { ...this.poleVector };
    clone.chain = [...this.chain];
    clone.iterations = this.iterations;
    clone.tolerance = this.tolerance;
    return clone;
  }
}
