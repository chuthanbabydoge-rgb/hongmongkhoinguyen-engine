import { AudioEffect, EffectType } from "./AudioEffect.js";

export class AudioEcho extends AudioEffect {
  private delay: number;
  private decay: number;
  private feedback: number;

  constructor() {
    super(EffectType.Echo);
    this.delay = 0.5;
    this.decay = 0.5;
    this.feedback = 0.5;
  }

  setDelay(delay: number): void {
    this.delay = Math.max(0, Math.min(2, delay));
  }

  getDelay(): number {
    return this.delay;
  }

  setDecay(decay: number): void {
    this.decay = Math.max(0, Math.min(1, decay));
  }

  getDecay(): number {
    return this.decay;
  }

  setFeedback(feedback: number): void {
    this.feedback = Math.max(0, Math.min(1, feedback));
  }

  getFeedback(): number {
    return this.feedback;
  }

  process(input: Float32Array): Float32Array {
    if (!this.enabled) {
      return input;
    }
    // Echo processing implementation
    return input;
  }

  clone(): AudioEcho {
    const clone = new AudioEcho();
    clone.enabled = this.enabled;
    clone.wet = this.wet;
    clone.dry = this.dry;
    clone.delay = this.delay;
    clone.decay = this.decay;
    clone.feedback = this.feedback;
    return clone;
  }
}
