import { IKSolver, IKType } from "./IKSolver.js";
import { Skeleton } from "./Skeleton.js";
import { Vector3 } from "./Bone.js";

export class FABRIK extends IKSolver {
  private chainLengths: number[] = [];
  private totalLength: number = 0;

  constructor() {
    super(IKType.FABRIK);
  }

  setChain(bones: string[]): void {
    super.setChain(bones);
    this.calculateChainLengths();
  }

  private calculateChainLengths(): void {
    this.chainLengths = [];
    this.totalLength = 0;

    if (!this.skeleton) {
      return;
    }

    for (let i = 0; i < this.chain.length - 1; i++) {
      const bone1 = this.skeleton.getBone(this.chain[i]);
      const bone2 = this.skeleton.getBone(this.chain[i + 1]);

      if (bone1 && bone2) {
        const length = this.distance(bone1.position, bone2.position);
        this.chainLengths.push(length);
        this.totalLength += length;
      }
    }
  }

  private distance(v1: Vector3, v2: Vector3): number {
    const dx = v2.x - v1.x;
    const dy = v2.y - v1.y;
    const dz = v2.z - v1.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  solve(): boolean {
    if (!this.skeleton || this.chain.length < 2) {
      return false;
    }

    const rootBone = this.skeleton.getBone(this.chain[0]);
    const tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);

    if (!rootBone || !tipBone) {
      return false;
    }

    const targetDistance = this.distance(rootBone.position, this.target);

    if (targetDistance > this.totalLength) {
      this.stretchChain();
    } else {
      this.iterateChain();
    }

    return true;
  }

  private stretchChain(): void {
    if (!this.skeleton) {
      return;
    }

    const rootBone = this.skeleton.getBone(this.chain[0]);
    if (!rootBone) {
      return;
    }

    const direction = this.normalize(this.subtract(this.target, rootBone.position));

    let currentPos = { ...rootBone.position };
    for (let i = 0; i < this.chain.length; i++) {
      const bone = this.skeleton.getBone(this.chain[i]);
      if (bone) {
        bone.position = { ...currentPos };
        if (i < this.chainLengths.length) {
          currentPos = this.add(currentPos, this.scale(direction, this.chainLengths[i]));
        }
      }
    }
  }

  private iterateChain(): void {
    for (let iteration = 0; iteration < this.getIterations(); iteration++) {
      this.backwardReach();
      this.forwardReach();

      if (this.checkConvergence()) {
        break;
      }
    }
  }

  private backwardReach(): void {
    if (!this.skeleton) {
      return;
    }

    const tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
    if (!tipBone) {
      return;
    }

    tipBone.position = { ...this.target };

    for (let i = this.chain.length - 2; i >= 0; i--) {
      const bone = this.skeleton.getBone(this.chain[i]);
      const nextBone = this.skeleton.getBone(this.chain[i + 1]);

      if (bone && nextBone) {
        const direction = this.normalize(this.subtract(bone.position, nextBone.position));
        bone.position = this.add(nextBone.position, this.scale(direction, this.chainLengths[i]));
      }
    }
  }

  private forwardReach(): void {
    if (!this.skeleton) {
      return;
    }

    const rootBone = this.skeleton.getBone(this.chain[0]);
    if (!rootBone) {
      return;
    }

    for (let i = 0; i < this.chain.length - 1; i++) {
      const bone = this.skeleton.getBone(this.chain[i]);
      const nextBone = this.skeleton.getBone(this.chain[i + 1]);

      if (bone && nextBone) {
        const direction = this.normalize(this.subtract(nextBone.position, bone.position));
        nextBone.position = this.add(bone.position, this.scale(direction, this.chainLengths[i]));
      }
    }
  }

  private checkConvergence(): boolean {
    if (!this.skeleton) {
      return true;
    }

    const tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
    if (!tipBone) {
      return true;
    }

    return this.distance(tipBone.position, this.target) < this.getTolerance();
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

  clone(): FABRIK {
    const clone = new FABRIK();
    clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
    clone.target = { ...this.target };
    clone.poleVector = { ...this.poleVector };
    clone.chain = [...this.chain];
    clone.iterations = this.iterations;
    clone.tolerance = this.tolerance;
    clone.chainLengths = [...this.chainLengths];
    clone.totalLength = this.totalLength;
    return clone;
  }
}
