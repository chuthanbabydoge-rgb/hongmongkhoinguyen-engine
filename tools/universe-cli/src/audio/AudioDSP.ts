import { AudioEffect, EffectType } from "./AudioEffect.js";

export class AudioDSP {
  private effects: AudioEffect[] = [];
  private sampleRate: number;

  constructor(sampleRate: number = 44100) {
    this.sampleRate = sampleRate;
  }

  addEffect(effect: AudioEffect): void {
    this.effects.push(effect);
  }

  removeEffect(index: number): void {
    this.effects.splice(index, 1);
  }

  getEffects(): AudioEffect[] {
    return [...this.effects];
  }

  process(input: Float32Array): Float32Array {
    let output = input;
    for (const effect of this.effects) {
      if (effect.isEnabled()) {
        output = effect.process(output);
      }
    }
    return output;
  }

  setSampleRate(sampleRate: number): void {
    this.sampleRate = sampleRate;
  }

  getSampleRate(): number {
    return this.sampleRate;
  }

  clear(): void {
    this.effects = [];
  }

  clone(): AudioDSP {
    const clone = new AudioDSP(this.sampleRate);
    clone.effects = this.effects.map(e => e.clone());
    return clone;
  }
}
