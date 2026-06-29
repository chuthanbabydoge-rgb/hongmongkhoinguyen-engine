import { AudioEffect, EffectType } from "./AudioEffect.js";

export class AudioDistortion extends AudioEffect {
  private distortionType: string;
  private level: number;

  constructor() {
    super(EffectType.Distortion);
    this.distortionType = "hard";
    this.level = 0.5;
  }

  setType(type: string): void {
    this.distortionType = type;
  }

  getType(): string {
    return this.distortionType;
  }

  setLevel(level: number): void {
    this.level = Math.max(0, Math.min(1, level));
  }

  getLevel(): number {
    return this.level;
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // Distortion processing implementation
    return input;
  }

  clone(): AudioDistortion {
    const clone = new AudioDistortion();
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.level = this.level;
    clone.distortionType = this.distortionType;
    return clone;
  }
}
