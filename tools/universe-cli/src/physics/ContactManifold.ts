import { Collider } from "./Collider.js";

export interface ContactPoint {
  position: [number, number, number];
  normal: [number, number, number];
  penetration: number;
}

export interface ContactManifold {
  colliderA: Collider;
  colliderB: Collider;
  normal: [number, number, number];
  contacts: ContactPoint[];
  impulse: number;
  relativeVelocity: number;
  separation: number;
}
