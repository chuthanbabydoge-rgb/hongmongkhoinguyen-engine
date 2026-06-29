import { AudioEffect } from "./AudioEffect.js";

export class AudioBus {
  id: string;
  name: string;
  volume: number;
  mute: boolean;
  solo: boolean;
  effects: AudioEffect[];
  sends: Map<string, number>;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.volume = 1.0;
    this.mute = false;
    this.solo = false;
    this.effects = [];
    this.sends = new Map();
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  getVolume(): number {
    return this.mute ? 0 : this.volume;
  }

  setMute(mute: boolean): void {
    this.mute = mute;
  }

  isMuted(): boolean {
    return this.mute;
  }

  setSolo(solo: boolean): void {
    this.solo = solo;
  }

  isSolo(): boolean {
    return this.solo;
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

  addSend(busId: string, amount: number): void {
    this.sends.set(busId, Math.max(0, Math.min(1, amount)));
  }

  removeSend(busId: string): void {
    this.sends.delete(busId);
  }

  getSend(busId: string): number | undefined {
    return this.sends.get(busId);
  }

  getAllSends(): Map<string, number> {
    return new Map(this.sends);
  }

  update(deltaTime: number): void {
    for (const effect of this.effects) {
      effect.update(deltaTime);
    }
  }

  clone(): AudioBus {
    const clone = new AudioBus(this.id, this.name);
    clone.volume = this.volume;
    clone.mute = this.mute;
    clone.solo = this.solo;
    clone.effects = this.effects.map(e => e.clone());
    clone.sends = new Map(this.sends);
    return clone;
  }
}
