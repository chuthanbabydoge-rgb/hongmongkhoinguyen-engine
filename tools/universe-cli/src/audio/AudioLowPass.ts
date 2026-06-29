import { AudioFilter, FilterType } from "./AudioFilter.js";

export class AudioLowPass extends AudioFilter {
  constructor() {
    super(FilterType.LowPass);
  }

  setFrequency(frequency: number): void {
    super.setFrequency(frequency);
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // Low pass filter implementation
    return input;
  }

  clone(): AudioLowPass {
    const clone = new AudioLowPass();
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.frequency = this.frequency;
    clone.q = this.q;
    clone.gain = this.gain;
    return clone;
  }
}
