export interface Ray {
  origin: [number, number, number];
  direction: [number, number, number];
}

export interface RaycastHit {
  collider: string;
  point: [number, number, number];
  normal: [number, number, number];
  distance: number;
}

export class RaycastUtils {
  static raycast(origin: [number, number, number], direction: [number, number, number], maxDistance: number): RaycastHit | null {
    // Simplified raycast implementation
    return null;
  }

  static raycastAll(origin: [number, number, number], direction: [number, number, number], maxDistance: number): RaycastHit[] {
    return [];
  }

  static sphereCast(origin: [number, number, number], direction: [number, number, number], radius: number, maxDistance: number): RaycastHit | null {
    return null;
  }

  static capsuleCast(start: [number, number, number], end: [number, number, number], radius: number, direction: [number, number, number], maxDistance: number): RaycastHit | null {
    return null;
  }

  static boxCast(center: [number, number, number], halfExtents: [number, number, number], direction: [number, number, number], maxDistance: number): RaycastHit | null {
    return null;
  }
}
