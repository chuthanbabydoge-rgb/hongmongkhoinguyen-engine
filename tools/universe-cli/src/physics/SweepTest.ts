import { RaycastHit } from "./Raycast.js";

export class SweepTestUtils {
  static sweepSphere(start: [number, number, number], end: [number, number, number], radius: number): RaycastHit | null {
    return null;
  }

  static sweepCapsule(start: [number, number, number], end: [number, number, number], radius: number, height: number): RaycastHit | null {
    return null;
  }

  static sweepBox(start: [number, number, number], end: [number, number, number], halfExtents: [number, number, number]): RaycastHit | null {
    return null;
  }
}
