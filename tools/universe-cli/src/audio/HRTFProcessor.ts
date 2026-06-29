import { Vector3 } from "./AudioSource.js";
import { AudioListener } from "./AudioListener.js";

export class HRTFProcessor {
  private enabled: boolean;
  private sampleRate: number;
  private impulseResponses: Map<string, Float32Array>;

  constructor(sampleRate: number = 44100) {
    this.enabled = true;
    this.sampleRate = sampleRate;
    this.impulseResponses = new Map();
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setSampleRate(sampleRate: number): void {
    this.sampleRate = sampleRate;
  }

  getSampleRate(): number {
    return this.sampleRate;
  }

  loadImpulseResponse(azimuth: number, elevation: number, data: Float32Array): void {
    const key = `${azimuth}_${elevation}`;
    this.impulseResponses.set(key, data);
  }

  getImpulseResponse(azimuth: number, elevation: number): Float32Array | undefined {
    const key = `${azimuth}_${elevation}`;
    return this.impulseResponses.get(key);
  }

  calculateAzimuth(sourcePosition: Vector3, listener: AudioListener): number {
    const lPos = listener.getPosition();
    const lForward = listener.getForward();
    const lUp = listener.getUp();

    const dx = sourcePosition.x - lPos.x;
    const dy = sourcePosition.y - lPos.y;
    const dz = sourcePosition.z - lPos.z;

    const rightX = lForward.y * lUp.z - lForward.z * lUp.y;
    const rightY = lForward.z * lUp.x - lForward.x * lUp.z;
    const rightZ = lForward.x * lUp.y - lForward.y * lUp.x;

    const forwardDot = dx * lForward.x + dy * lForward.y + dz * lForward.z;
    const rightDot = dx * rightX + dy * rightY + dz * rightZ;

    const azimuth = Math.atan2(rightDot, forwardDot) * (180 / Math.PI);
    return azimuth;
  }

  calculateElevation(sourcePosition: Vector3, listener: AudioListener): number {
    const lPos = listener.getPosition();
    const lUp = listener.getUp();

    const dx = sourcePosition.x - lPos.x;
    const dy = sourcePosition.y - lPos.y;
    const dz = sourcePosition.z - lPos.z;

    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (distance === 0) {
      return 0;
    }

    const upDot = dx * lUp.x + dy * lUp.y + dz * lUp.z;
    const elevation = Math.asin(upDot / distance) * (180 / Math.PI);
    return elevation;
  }

  process(input: Float32Array, azimuth: number, elevation: number): Float32Array {
    if (!this.enabled) {
      return input;
    }

    const ir = this.getImpulseResponse(azimuth, elevation);
    if (!ir) {
      return input;
    }

    // Convolve input with impulse response
    return input;
  }

  clone(): HRTFProcessor {
    const clone = new HRTFProcessor(this.sampleRate);
    clone.enabled = this.enabled;
    clone.impulseResponses = new Map(this.impulseResponses);
    return clone;
  }
}
