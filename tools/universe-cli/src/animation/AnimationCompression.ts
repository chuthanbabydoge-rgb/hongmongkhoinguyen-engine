import { AnimationClip } from "./AnimationClip.js";
import { AnimationCurve } from "./AnimationCurve.js";

export enum CompressionType {
  KeyframeReduction = "keyframe_reduction",
  CurveCompression = "curve_compression",
  QuaternionCompression = "quaternion_compression",
  PositionCompression = "position_compression",
  ScaleCompression = "scale_compression"
}

export class AnimationCompression {
  private type: CompressionType;
  private tolerance: number;
  private maxKeyframes: number;

  constructor(type: CompressionType = CompressionType.KeyframeReduction) {
    this.type = type;
    this.tolerance = 0.01;
    this.maxKeyframes = 100;
  }

  setType(type: CompressionType): void {
    this.type = type;
  }

  getType(): CompressionType {
    return this.type;
  }

  setTolerance(tolerance: number): void {
    this.tolerance = Math.max(0, tolerance);
  }

  getTolerance(): number {
    return this.tolerance;
  }

  setMaxKeyframes(max: number): void {
    this.maxKeyframes = Math.max(1, max);
  }

  getMaxKeyframes(): number {
    return this.maxKeyframes;
  }

  compress(clip: AnimationClip): AnimationClip {
    const compressedClip = clip.clone();

    switch (this.type) {
      case CompressionType.KeyframeReduction:
        return this.reduceKeyframes(compressedClip);
      case CompressionType.CurveCompression:
        return this.compressCurves(compressedClip);
      case CompressionType.QuaternionCompression:
        return this.compressQuaternions(compressedClip);
      case CompressionType.PositionCompression:
        return this.compressPositions(compressedClip);
      case CompressionType.ScaleCompression:
        return this.compressScales(compressedClip);
      default:
        return compressedClip;
    }
  }

  private reduceKeyframes(clip: AnimationClip): AnimationClip {
    const curves = clip.getCurves();
    for (const [property, curve] of curves) {
      const reducedKeyframes = this.reduceCurveKeyframes(curve);
      const newCurve = new AnimationCurve();
      reducedKeyframes.forEach(kf => newCurve.addKeyframe(kf));
      clip.removeCurve(property);
      clip.addCurve(property, newCurve);
    }
    return clip;
  }

  private reduceCurveKeyframes(curve: AnimationCurve): any[] {
    const keyframes = curve.getKeyframes();
    if (keyframes.length <= 2) {
      return [...keyframes];
    }

    const reduced: any[] = [keyframes[0]];
    
    for (let i = 1; i < keyframes.length - 1; i++) {
      const prev = reduced[reduced.length - 1];
      const current = keyframes[i];
      const next = keyframes[i + 1];

      if (!this.isKeyframeRedundant(prev, current, next)) {
        reduced.push(current);
      }
    }

    reduced.push(keyframes[keyframes.length - 1]);
    return reduced;
  }

  private isKeyframeRedundant(prev: any, current: any, next: any): boolean {
    const interpolated = this.interpolateValue(prev, next, current.time);
    const diff = Math.abs(interpolated - current.value);
    return diff < this.tolerance;
  }

  private interpolateValue(prev: any, next: any, time: number): number {
    const t = (time - prev.time) / (next.time - prev.time);
    return prev.value + (next.value - prev.value) * t;
  }

  private compressCurves(clip: AnimationClip): AnimationClip {
    const curves = clip.getCurves();
    for (const [property, curve] of curves) {
      const keyframes = curve.getKeyframes();
      const quantized = this.quantizeKeyframes(keyframes);
      const newCurve = new AnimationCurve();
      quantized.forEach(kf => newCurve.addKeyframe(kf));
      clip.removeCurve(property);
      clip.addCurve(property, newCurve);
    }
    return clip;
  }

  private quantizeKeyframes(keyframes: any[]): any[] {
    return keyframes.map(kf => ({
      ...kf,
      value: Math.round(kf.value / this.tolerance) * this.tolerance
    }));
  }

  private compressQuaternions(clip: AnimationClip): AnimationClip {
    const curves = clip.getCurves();
    for (const [property, curve] of curves) {
      if (property.includes("rotation")) {
        const keyframes = curve.getKeyframes();
        const compressed = this.compressQuaternionKeyframes(keyframes);
        const newCurve = new AnimationCurve();
        compressed.forEach(kf => newCurve.addKeyframe(kf));
        clip.removeCurve(property);
        clip.addCurve(property, newCurve);
      }
    }
    return clip;
  }

  private compressQuaternionKeyframes(keyframes: any[]): any[] {
    return keyframes.map(kf => {
      const q = kf.value;
      const smallest = this.findSmallestQuaternionComponent(q);
      const compressed = this.dropSmallestComponent(q, smallest);
      return { ...kf, value: compressed };
    });
  }

  private findSmallestQuaternionComponent(q: any): string {
    const components = ["x", "y", "z", "w"];
    const absComponents = components.map(c => Math.abs(q[c]));
    const minAbs = Math.min(...absComponents);
    return components[absComponents.indexOf(minAbs)];
  }

  private dropSmallestComponent(q: any, smallest: string): any {
    const compressed: any = { ...q };
    delete compressed[smallest];
    return compressed;
  }

  private compressPositions(clip: AnimationClip): AnimationClip {
    const curves = clip.getCurves();
    for (const [property, curve] of curves) {
      if (property.includes("position")) {
        const keyframes = curve.getKeyframes();
        const quantized = this.quantizeKeyframes(keyframes);
        const newCurve = new AnimationCurve();
        quantized.forEach(kf => newCurve.addKeyframe(kf));
        clip.removeCurve(property);
        clip.addCurve(property, newCurve);
      }
    }
    return clip;
  }

  private compressScales(clip: AnimationClip): AnimationClip {
    const curves = clip.getCurves();
    for (const [property, curve] of curves) {
      if (property.includes("scale")) {
        const keyframes = curve.getKeyframes();
        const quantized = this.quantizeKeyframes(keyframes);
        const newCurve = new AnimationCurve();
        quantized.forEach(kf => newCurve.addKeyframe(kf));
        clip.removeCurve(property);
        clip.addCurve(property, newCurve);
      }
    }
    return clip;
  }

  clone(): AnimationCompression {
    const clone = new AnimationCompression(this.type);
    clone.tolerance = this.tolerance;
    clone.maxKeyframes = this.maxKeyframes;
    return clone;
  }
}
