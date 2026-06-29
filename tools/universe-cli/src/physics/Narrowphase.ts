import { Collider } from "./Collider.js";

export enum NarrowphaseType {
  SAT = "sat",
  GJK = "gjk",
  EPA = "epa"
}

export interface ContactManifold {
  colliderA: Collider;
  colliderB: Collider;
  normal: [number, number, number];
  contacts: any[];
  impulse: number;
  relativeVelocity: number;
  separation: number;
}

export class Narrowphase {
  private type = NarrowphaseType.SAT;

  detectCollision(colliderA: Collider, colliderB: Collider): ContactManifold | null {
    // Simplified collision detection
    if (this.checkAABBOverlap(colliderA, colliderB)) {
      return this.createManifold(colliderA, colliderB);
    }
    return null;
  }

  private checkAABBOverlap(a: Collider, b: Collider): boolean {
    return (
      a.bounds[0] <= b.bounds[3] && a.bounds[3] >= b.bounds[0] &&
      a.bounds[1] <= b.bounds[4] && a.bounds[4] >= b.bounds[1] &&
      a.bounds[2] <= b.bounds[5] && a.bounds[5] >= b.bounds[2]
    );
  }

  private createManifold(colliderA: Collider, colliderB: Collider): ContactManifold {
    return {
      colliderA,
      colliderB,
      normal: [0, 1, 0],
      contacts: [],
      impulse: 0,
      relativeVelocity: 0,
      separation: 0
    };
  }

  sphereSphereCollision(centerA: [number, number, number], radiusA: number, centerB: [number, number, number], radiusB: number): boolean {
    const dx = centerA[0] - centerB[0];
    const dy = centerA[1] - centerB[1];
    const dz = centerA[2] - centerB[2];
    const distSq = dx * dx + dy * dy + dz * dz;
    const radiusSum = radiusA + radiusB;
    return distSq < radiusSum * radiusSum;
  }

  capsuleCapsuleCollision(): boolean {
    return false;
  }

  meshCollision(): boolean {
    return false;
  }

  terrainCollision(): boolean {
    return false;
  }

  setType(type: NarrowphaseType): void {
    this.type = type;
  }

  getType(): NarrowphaseType {
    return this.type;
  }
}
