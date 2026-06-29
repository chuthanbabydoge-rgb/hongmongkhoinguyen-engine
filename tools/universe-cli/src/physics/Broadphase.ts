import { Collider } from "./Collider.js";

export enum BroadphaseType {
  DynamicAABBTree = "dynamicAABBTree",
  SweepAndPrune = "sweepAndPrune",
  BVH = "bvh",
  Grid = "grid"
}

export interface ColliderPair {
  a: Collider;
  b: Collider;
}

export class Broadphase {
  private colliders = new Map<string, Collider>();
  private type = BroadphaseType.DynamicAABBTree;

  addCollider(collider: Collider): void {
    this.colliders.set(collider.id, collider);
  }

  removeCollider(collider: Collider): void {
    this.colliders.delete(collider.id);
  }

  findPairs(colliders: Map<string, Collider>): ColliderPair[] {
    const pairs: ColliderPair[] = [];
    const colliderArray = Array.from(colliders.values());

    for (let i = 0; i < colliderArray.length; i++) {
      for (let j = i + 1; j < colliderArray.length; j++) {
        const a = colliderArray[i];
        const b = colliderArray[j];

        if (this.checkAABBOverlap(a, b)) {
          pairs.push({ a, b });
        }
      }
    }

    return pairs;
  }

  queryOverlap(position: [number, number, number], radius: number): Collider[] {
    const results: Collider[] = [];
    const radiusSq = radius * radius;

    for (const collider of this.colliders.values()) {
      const cx = (collider.bounds[0] + collider.bounds[3]) / 2;
      const cy = (collider.bounds[1] + collider.bounds[4]) / 2;
      const cz = (collider.bounds[2] + collider.bounds[5]) / 2;

      const dx = cx - position[0];
      const dy = cy - position[1];
      const dz = cz - position[2];
      const distSq = dx * dx + dy * dy + dz * dz;

      if (distSq < radiusSq) {
        results.push(collider);
      }
    }

    return results;
  }

  private checkAABBOverlap(a: Collider, b: Collider): boolean {
    return (
      a.bounds[0] <= b.bounds[3] && a.bounds[3] >= b.bounds[0] &&
      a.bounds[1] <= b.bounds[4] && a.bounds[4] >= b.bounds[1] &&
      a.bounds[2] <= b.bounds[5] && a.bounds[5] >= b.bounds[2]
    );
  }

  setType(type: BroadphaseType): void {
    this.type = type;
  }

  getType(): BroadphaseType {
    return this.type;
  }

  clear(): void {
    this.colliders.clear();
  }
}
