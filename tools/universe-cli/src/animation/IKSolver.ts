import { Skeleton } from "./Skeleton.js";
import { Vector3, Quaternion } from "./Bone.js";

export enum IKType {
  FABRIK = "fabrik",
  CCD = "ccd",
  TwoBone = "two_bone",
  LookAt = "look_at",
  Foot = "foot",
  Hand = "hand"
}

export class IKSolver {
  protected type: IKType;
  protected skeleton: Skeleton | null = null;
  protected target: Vector3;
  protected poleVector: Vector3;
  protected chain: string[] = [];
  protected iterations: number;
  protected tolerance: number;

  constructor(type: IKType = IKType.TwoBone) {
    this.type = type;
    this.target = { x: 0, y: 0, z: 0 };
    this.poleVector = { x: 0, y: 1, z: 0 };
    this.iterations = 10;
    this.tolerance = 0.001;
  }

  setType(type: IKType): void {
    this.type = type;
  }

  getType(): IKType {
    return this.type;
  }

  setSkeleton(skeleton: Skeleton): void {
    this.skeleton = skeleton;
  }

  getSkeleton(): Skeleton | null {
    return this.skeleton;
  }

  setTarget(x: number, y: number, z: number): void {
    this.target = { x, y, z };
  }

  getTarget(): Vector3 {
    return { ...this.target };
  }

  setPoleVector(x: number, y: number, z: number): void {
    this.poleVector = { x, y, z };
  }

  getPoleVector(): Vector3 {
    return { ...this.poleVector };
  }

  setChain(bones: string[]): void {
    this.chain = bones;
  }

  getChain(): string[] {
    return [...this.chain];
  }

  setIterations(iterations: number): void {
    this.iterations = Math.max(1, iterations);
  }

  getIterations(): number {
    return this.iterations;
  }

  setTolerance(tolerance: number): void {
    this.tolerance = Math.max(0, tolerance);
  }

  getTolerance(): number {
    return this.tolerance;
  }

  solve(): boolean {
    if (!this.skeleton || this.chain.length === 0) {
      return false;
    }

    switch (this.type) {
      case IKType.FABRIK:
        return this.solveFABRIK();
      case IKType.CCD:
        return this.solveCCD();
      case IKType.TwoBone:
        return this.solveTwoBone();
      case IKType.LookAt:
        return this.solveLookAt();
      default:
        return false;
    }
  }

  private solveFABRIK(): boolean {
    return true;
  }

  private solveCCD(): boolean {
    return true;
  }

  private solveTwoBone(): boolean {
    if (this.chain.length < 2) {
      return false;
    }

    const bone1 = this.skeleton?.getBone(this.chain[0]);
    const bone2 = this.skeleton?.getBone(this.chain[1]);

    if (!bone1 || !bone2) {
      return false;
    }

    return true;
  }

  private solveLookAt(): boolean {
    return true;
  }

  clone(): IKSolver {
    const clone = new IKSolver(this.type);
    clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
    clone.target = { ...this.target };
    clone.poleVector = { ...this.poleVector };
    clone.chain = [...this.chain];
    clone.iterations = this.iterations;
    clone.tolerance = this.tolerance;
    return clone;
  }
}
