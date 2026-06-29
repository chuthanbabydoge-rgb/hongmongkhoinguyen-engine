import { AnimationCurve } from "./AnimationCurve.js";

export class AnimationChannel {
  private name: string;
  private curve: AnimationCurve;
  private weight: number;
  private additive: boolean;

  constructor(name: string, curve: AnimationCurve) {
    this.name = name;
    this.curve = curve;
    this.weight = 1.0;
    this.additive = false;
  }

  getName(): string {
    return this.name;
  }

  getCurve(): AnimationCurve {
    return this.curve;
  }

  setCurve(curve: AnimationCurve): void {
    this.curve = curve;
  }

  setWeight(weight: number): void {
    this.weight = Math.max(0, Math.min(1, weight));
  }

  getWeight(): number {
    return this.weight;
  }

  setAdditive(additive: boolean): void {
    this.additive = additive;
  }

  isAdditive(): boolean {
    return this.additive;
  }

  evaluate(time: number): number {
    const value = this.curve.evaluate(time);
    return this.additive ? value * this.weight : value;
  }

  clone(): AnimationChannel {
    const clone = new AnimationChannel(this.name, this.curve.clone());
    clone.weight = this.weight;
    clone.additive = this.additive;
    return clone;
  }
}
