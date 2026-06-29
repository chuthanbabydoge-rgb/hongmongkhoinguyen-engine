import { AnimationCurve } from "./AnimationCurve.js";

export class AnimationTrack {
  private name: string;
  private path: string;
  private type: TrackType;
  private curves: Map<string, AnimationCurve> = new Map();
  private enabled: boolean;

  constructor(name: string, path: string, type: TrackType) {
    this.name = name;
    this.path = path;
    this.type = type;
    this.enabled = true;
  }

  getName(): string {
    return this.name;
  }

  getPath(): string {
    return this.path;
  }

  getType(): TrackType {
    return this.type;
  }

  addCurve(property: string, curve: AnimationCurve): void {
    this.curves.set(property, curve);
  }

  getCurve(property: string): AnimationCurve | undefined {
    return this.curves.get(property);
  }

  getCurves(): Map<string, AnimationCurve> {
    return new Map(this.curves);
  }

  removeCurve(property: string): void {
    this.curves.delete(property);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  sample(time: number): Map<string, number> {
    if (!this.enabled) {
      return new Map();
    }
    const result = new Map<string, number>();
    for (const [property, curve] of this.curves) {
      const value = curve.evaluate(time);
      result.set(property, value);
    }
    return result;
  }

  clone(): AnimationTrack {
    const clone = new AnimationTrack(this.name, this.path, this.type);
    clone.enabled = this.enabled;
    for (const [property, curve] of this.curves) {
      clone.addCurve(property, curve.clone());
    }
    return clone;
  }
}

export enum TrackType {
  Position = "position",
  Rotation = "rotation",
  Scale = "scale",
  Float = "float",
  Int = "int",
  Bool = "bool",
  Vector3 = "vector3",
  Quaternion = "quaternion",
  Color = "color",
  Custom = "custom"
}
