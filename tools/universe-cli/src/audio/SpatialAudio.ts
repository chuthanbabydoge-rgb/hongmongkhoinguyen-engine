import { AudioSource, Vector3 } from "./AudioSource.js";
import { AudioListener } from "./AudioListener.js";

export class SpatialAudio {
  private enabled: boolean;
  private dopplerEnabled: boolean;
  private distanceModel: string;
  private speedOfSound: number;

  constructor() {
    this.enabled = true;
    this.dopplerEnabled = true;
    this.distanceModel = "inverse";
    this.speedOfSound = 343;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setDopplerEnabled(enabled: boolean): void {
    this.dopplerEnabled = enabled;
  }

  isDopplerEnabled(): boolean {
    return this.dopplerEnabled;
  }

  setDistanceModel(model: string): void {
    this.distanceModel = model;
  }

  getDistanceModel(): string {
    return this.distanceModel;
  }

  setSpeedOfSound(speed: number): void {
    this.speedOfSound = speed;
  }

  getSpeedOfSound(): number {
    return this.speedOfSound;
  }

  calculateDistance(source: AudioSource, listener: AudioListener): number {
    const sPos = source.getPosition();
    const lPos = listener.getPosition();
    const dx = sPos.x - lPos.x;
    const dy = sPos.y - lPos.y;
    const dz = sPos.z - lPos.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  calculateAttenuation(distance: number, minDistance: number, maxDistance: number): number {
    if (distance < minDistance) {
      return 1.0;
    }
    if (distance > maxDistance) {
      return 0.0;
    }

    switch (this.distanceModel) {
      case "linear":
        return 1 - (distance - minDistance) / (maxDistance - minDistance);
      case "inverse":
        return minDistance / distance;
      case "exponential":
        return Math.pow(distance / minDistance, -1);
      default:
        return 1 - (distance - minDistance) / (maxDistance - minDistance);
    }
  }

  calculateDoppler(source: AudioSource, listener: AudioListener): number {
    if (!this.dopplerEnabled) {
      return 1.0;
    }

    const sPos = source.getPosition();
    const lPos = listener.getPosition();
    const sVel = source.velocity;
    const lVel = listener.getVelocity();

    const distance = this.calculateDistance(source, listener);
    if (distance === 0) {
      return 1.0;
    }

    const dx = sPos.x - lPos.x;
    const dy = sPos.y - lPos.y;
    const dz = sPos.z - lPos.z;

    const nx = dx / distance;
    const ny = dy / distance;
    const nz = dz / distance;

    const vSource = sVel.x * nx + sVel.y * ny + sVel.z * nz;
    const vListener = lVel.x * nx + lVel.y * ny + lVel.z * nz;

    const dopplerFactor = (this.speedOfSound - vListener) / (this.speedOfSound - vSource);
    return Math.max(0.5, Math.min(2, dopplerFactor));
  }

  calculatePanning(source: AudioSource, listener: AudioListener): { left: number; right: number } {
    const sPos = source.getPosition();
    const lPos = listener.getPosition();
    const lForward = listener.getForward();
    const lUp = listener.getUp();

    const dx = sPos.x - lPos.x;
    const dy = sPos.y - lPos.y;
    const dz = sPos.z - lPos.z;

    const rightX = lForward.y * lUp.z - lForward.z * lUp.y;
    const rightY = lForward.z * lUp.x - lForward.x * lUp.z;
    const rightZ = lForward.x * lUp.y - lForward.y * lUp.x;

    const dot = dx * rightX + dy * rightY + dz * rightZ;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (distance === 0) {
      return { left: 1, right: 1 };
    }

    const pan = dot / distance;
    const left = Math.max(0, 1 - pan);
    const right = Math.max(0, 1 + pan);

    return { left, right };
  }

  clone(): SpatialAudio {
    const clone = new SpatialAudio();
    clone.enabled = this.enabled;
    clone.dopplerEnabled = this.dopplerEnabled;
    clone.distanceModel = this.distanceModel;
    clone.speedOfSound = this.speedOfSound;
    return clone;
  }
}
