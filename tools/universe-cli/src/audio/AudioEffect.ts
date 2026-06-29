export enum EffectType {
  Reverb = "reverb",
  Echo = "echo",
  Delay = "delay",
  LowPass = "low_pass",
  HighPass = "high_pass",
  BandPass = "band_pass",
  Distortion = "distortion",
  Limiter = "limiter",
  Compressor = "compressor",
  Equalizer = "equalizer",
  PitchShift = "pitch_shift",
  TimeStretch = "time_stretch",
  Chorus = "chorus",
  Flanger = "flanger",
  Phaser = "phaser"
}

export class AudioEffect {
  type: EffectType;
  enabled: boolean;
  wet: number;
  dry: number;
  parameters: Map<string, number>;

  constructor(type: EffectType) {
    this.type = type;
    this.enabled = true;
    this.wet = 0.5;
    this.dry = 0.5;
    this.parameters = new Map();
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setWet(wet: number): void {
    this.wet = Math.max(0, Math.min(1, wet));
  }

  getWet(): number {
    return this.wet;
  }

  setDry(dry: number): void {
    this.dry = Math.max(0, Math.min(1, dry));
  }

  getDry(): number {
    return this.dry;
  }

  setParameter(name: string, value: number): void {
    this.parameters.set(name, value);
  }

  getParameter(name: string): number | undefined {
    return this.parameters.get(name);
  }

  getParameters(): Map<string, number> {
    return new Map(this.parameters);
  }

  update(deltaTime: number): void {
    // Update effect parameters over time
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // Process audio through effect
    return input;
  }

  clone(): AudioEffect {
    const clone = new AudioEffect(this.type);
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.parameters = new Map(this.parameters);
    return clone;
  }
}
