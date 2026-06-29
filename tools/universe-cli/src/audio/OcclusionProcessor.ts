import { AudioSource, Vector3 } from "./AudioSource.js";
import { AudioListener } from "./AudioListener.js";

export class OcclusionProcessor {
  private enabled: boolean;
  private occlusionFactor: number;
  private raycastDistance: number;

  constructor() {
    this.enabled = true;
    this.occlusionFactor = 0.5;
    this.raycastDistance = 100;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setOcclusionFactor(factor: number): void {
    this.occlusionFactor = Math.max(0, Math.min(1, factor));
  }

  getOcclusionFactor(): number {
    return this.occlusionFactor;
  }

  setRaycastDistance(distance: number): void {
    this.raycastDistance = distance;
  }

  getRaycastDistance(): number {
    return this.raycastDistance;
  }

  calculateOcclusion(source: AudioSource, listener: AudioListener, obstacles: any[]): number {
    if (!this.enabled) {
      return 0;
    }

    const sPos = source.getPosition();
    const lPos = listener.getPosition();

    let occlusion = 0;
    const rayCount = 8;

    for (let i = 0; i < rayCount; i++) {
      const angle = (i / rayCount) * Math.PI * 2;
      const offset = {
        x: Math.cos(angle) * 0.5,
        y: Math.sin(angle) * 0.5,
        z: 0
      };

      const rayStart = {
        x: sPos.x + offset.x,
        y: sPos.y + offset.y,
        z: sPos.z + offset.z
      };

      const rayEnd = {
        x: lPos.x + offset.x,
        y: lPos.y + offset.y,
        z: lPos.z + offset.z
      };

      if (this.raycastHitsObstacle(rayStart, rayEnd, obstacles)) {
        occlusion += this.occlusionFactor / rayCount;
      }
    }

    return Math.min(1, occlusion);
  }

  private raycastHitsObstacle(start: Vector3, end: Vector3, obstacles: any[]): boolean {
    // Simplified raycast check
    for (const obstacle of obstacles) {
      if (this.lineIntersectsBox(start, end, obstacle)) {
        return true;
      }
    }
    return false;
  }

  private lineIntersectsBox(start: Vector3, end: Vector3, box: any): boolean {
    // Simplified box intersection check
    return false;
  }

  applyOcclusionToVolume(volume: number, occlusion: number): number {
    return volume * (1 - occlusion);
  }

  applyOcclusionToFilter(occlusion: number): number {
    return 1 - occlusion * 0.8;
  }

  clone(): OcclusionProcessor {
    const clone = new OcclusionProcessor();
    clone.enabled = this.enabled;
    clone.occlusionFactor = this.occlusionFactor;
    clone.raycastDistance = this.raycastDistance;
    return clone;
  }
}
