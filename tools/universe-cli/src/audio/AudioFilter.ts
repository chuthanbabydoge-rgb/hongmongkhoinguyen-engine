import { AudioEffect, EffectType } from "./AudioEffect.js";

export enum FilterType {
  LowPass = "low_pass",
  HighPass = "high_pass",
  BandPass = "band_pass",
  Notch = "notch",
  Peak = "peak",
  LowShelf = "low_shelf",
  HighShelf = "high_shelf"
}

export class AudioFilter extends AudioEffect {
  protected filterType: FilterType;
  protected frequency: number;
  protected q: number;
  protected gain: number;

  constructor(filterType: FilterType = FilterType.LowPass) {
    super(EffectType.LowPass);
    this.filterType = filterType;
    this.frequency = 1000;
    this.q = 1;
    this.gain = 0;
  }

  setFilterType(type: FilterType): void {
    this.filterType = type;
  }

  getFilterType(): FilterType {
    return this.filterType;
  }

  setFrequency(frequency: number): void {
    this.frequency = Math.max(20, Math.min(20000, frequency));
  }

  getFrequency(): number {
    return this.frequency;
  }

  setQ(q: number): void {
    this.q = Math.max(0.1, Math.min(20, q));
  }

  getQ(): number {
    return this.q;
  }

  setGain(gain: number): void {
    this.gain = Math.max(-40, Math.min(40, gain));
  }

  getGain(): number {
    return this.gain;
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // Filter processing implementation
    return input;
  }

  clone(): AudioFilter {
    const clone = new AudioFilter(this.filterType);
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.frequency = this.frequency;
    clone.q = this.q;
    clone.gain = this.gain;
    return clone;
  }
}
