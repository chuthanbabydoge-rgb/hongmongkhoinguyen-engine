import { AnimationClip } from "./AnimationClip.js";
import { AnimationCurve, Keyframe } from "./AnimationCurve.js";

export enum SerializationFormat {
  JSON = "json",
  Binary = "binary",
  XML = "xml",
  Custom = "custom"
}

export class AnimationSerializer {
  private format: SerializationFormat;
  private version: string;

  constructor(format: SerializationFormat = SerializationFormat.JSON) {
    this.format = format;
    this.version = "1.0";
  }

  setFormat(format: SerializationFormat): void {
    this.format = format;
  }

  getFormat(): SerializationFormat {
    return this.format;
  }

  setVersion(version: string): void {
    this.version = version;
  }

  getVersion(): string {
    return this.version;
  }

  serialize(clip: AnimationClip): string {
    switch (this.format) {
      case SerializationFormat.JSON:
        return this.serializeToJSON(clip);
      case SerializationFormat.Binary:
        return this.serializeToBinary(clip);
      case SerializationFormat.XML:
        return this.serializeToXML(clip);
      case SerializationFormat.Custom:
        return this.serializeToCustom(clip);
      default:
        return this.serializeToJSON(clip);
    }
  }

  private serializeToJSON(clip: AnimationClip): string {
    const data = {
      version: this.version,
      id: clip.id,
      name: clip.name,
      duration: clip.duration,
      frameRate: clip.getFrameRate(),
      wrapMode: clip.getWrapMode(),
      rootMotion: clip.hasRootMotion(),
      curves: this.serializeCurves(clip.getCurves())
    };
    return JSON.stringify(data, null, 2);
  }

  private serializeCurves(curves: Map<string, AnimationCurve>): any[] {
    const serialized: any[] = [];
    
    for (const [property, curve] of curves) {
      serialized.push({
        property,
        type: curve.getType(),
        keyframes: this.serializeKeyframes(curve.getKeyframes())
      });
    }

    return serialized;
  }

  private serializeKeyframes(keyframes: Keyframe[]): any[] {
    return keyframes.map(kf => ({
      time: kf.time,
      value: kf.value,
      inTangent: kf.inTangent,
      outTangent: kf.outTangent,
      inWeight: kf.inWeight,
      outWeight: kf.outWeight
    }));
  }

  private serializeToBinary(clip: AnimationClip): string {
    return "";
  }

  private serializeToXML(clip: AnimationClip): string {
    return "";
  }

  private serializeToCustom(clip: AnimationClip): string {
    return "";
  }

  deserialize(data: string): AnimationClip | null {
    switch (this.format) {
      case SerializationFormat.JSON:
        return this.deserializeFromJSON(data);
      case SerializationFormat.Binary:
        return this.deserializeFromBinary(data);
      case SerializationFormat.XML:
        return this.deserializeFromXML(data);
      case SerializationFormat.Custom:
        return this.deserializeFromCustom(data);
      default:
        return this.deserializeFromJSON(data);
    }
  }

  private deserializeFromJSON(data: string): AnimationClip | null {
    try {
      const parsed = JSON.parse(data);
      const clip = new AnimationClip(parsed.id || "deserialized", parsed.name || "Animation", parsed.duration || 1);
      
      if (parsed.frameRate) {
        clip.setFrameRate(parsed.frameRate);
      }
      if (parsed.wrapMode) {
        clip.setWrapMode(parsed.wrapMode);
      }
      if (parsed.rootMotion !== undefined) {
        clip.setRootMotion(parsed.rootMotion);
      }

      if (parsed.curves && Array.isArray(parsed.curves)) {
        for (const curveData of parsed.curves) {
          const curve = new AnimationCurve();
          if (curveData.keyframes && Array.isArray(curveData.keyframes)) {
            for (const kfData of curveData.keyframes) {
              const keyframe = new Keyframe(
                kfData.time,
                kfData.value,
                kfData.inTangent,
                kfData.outTangent,
                kfData.inWeight,
                kfData.outWeight
              );
              curve.addKeyframe(keyframe);
            }
          }
          clip.addCurve(curveData.property, curve);
        }
      }

      return clip;
    } catch (error) {
      console.error("Failed to deserialize animation:", error);
      return null;
    }
  }

  private deserializeFromBinary(data: string): AnimationClip | null {
    return null;
  }

  private deserializeFromXML(data: string): AnimationClip | null {
    return null;
  }

  private deserializeFromCustom(data: string): AnimationClip | null {
    return null;
  }

  clone(): AnimationSerializer {
    const clone = new AnimationSerializer(this.format);
    clone.version = this.version;
    return clone;
  }
}
