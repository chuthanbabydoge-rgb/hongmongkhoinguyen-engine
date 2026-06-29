import { Collider } from "./Collider.js";
import { RaycastHit } from "./Raycast.js";

export class PhysicsQuery {
  static raycast(origin: [number, number, number], direction: [number, number, number], maxDistance: number): RaycastHit | null {
    return null;
  }

  static raycastAll(origin: [number, number, number], direction: [number, number, number], maxDistance: number): RaycastHit[] {
    return [];
  }

  static overlapSphere(position: [number, number, number], radius: number): Collider[] {
    return [];
  }

  static overlapBox(center: [number, number, number], halfExtents: [number, number, number]): Collider[] {
    return [];
  }

  static overlapCapsule(start: [number, number, number], end: [number, number, number], radius: number): Collider[] {
    return [];
  }

  static sweepSphere(start: [number, number, number], end: [number, number, number], radius: number): RaycastHit | null {
    return null;
  }

  static sweepCapsule(start: [number, number, number], end: [number, number, number], radius: number, height: number): RaycastHit | null {
    return null;
  }

  static sweepBox(start: [number, number, number], end: [number, number, number], halfExtents: [number, number, number]): RaycastHit | null {
    return null;
  }

  static closestPoint(position: [number, number, number], collider: Collider): [number, number, number] {
    return [0, 0, 0];
  }

  static distance(positionA: [number, number, number], positionB: [number, number, number]): number {
    const dx = positionA[0] - positionB[0];
    const dy = positionA[1] - positionB[1];
    const dz = positionA[2] - positionB[2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  static penetration(colliderA: Collider, colliderB: Collider): number {
    return 0;
  }
}
