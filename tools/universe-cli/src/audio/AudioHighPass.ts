import { AudioFilter, FilterType } from "./AudioFilter.js";

export class AudioHighPass extends AudioFilter {
  constructor() {
    super(FilterType.HighPass);
  }

  setFrequency(frequency: number): void {
    super.setFrequency(frequency);
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // High pass filter implementation
    return input;
  }

  clone(): AudioHighPass {
    const clone = new AudioHighPass();
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.frequency = this.frequency;
    clone.q = this.q;
    clone.gain = this.gain;
    return clone;
  }
}
