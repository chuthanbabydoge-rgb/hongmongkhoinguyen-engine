import { AnimationClip } from "./AnimationClip.js";
import { AnimationCurve } from "./AnimationCurve.js";
import { AnimationTrack, TrackType } from "./AnimationTrack.js";

export enum ImportFormat {
  FBX = "fbx",
  GLTF = "gltf",
  OBJ = "obj",
  COLLADA = "collada",
  BVH = "bvh",
  Custom = "custom"
}

export class AnimationImporter {
  private format: ImportFormat;
  private scale: number;
  private frameRate: number;

  constructor(format: ImportFormat = ImportFormat.FBX) {
    this.format = format;
    this.scale = 1.0;
    this.frameRate = 30;
  }

  setFormat(format: ImportFormat): void {
    this.format = format;
  }

  getFormat(): ImportFormat {
    return this.format;
  }

  setScale(scale: number): void {
    this.scale = Math.max(0.001, scale);
  }

  getScale(): number {
    return this.scale;
  }

  setFrameRate(frameRate: number): void {
    this.frameRate = Math.max(1, frameRate);
  }

  getFrameRate(): number {
    return this.frameRate;
  }

  async import(filePath: string): Promise<AnimationClip | null> {
    try {
      const data = await this.readFile(filePath);
      return this.parseAnimation(data, filePath);
    } catch (error) {
      console.error("Failed to import animation:", error);
      return null;
    }
  }

  private async readFile(filePath: string): Promise<any> {
    return {};
  }

  private parseAnimation(data: any, filePath: string): AnimationClip | null {
    const clip = new AnimationClip("imported", filePath, 1);
    return clip;
  }

  importSync(filePath: string): AnimationClip | null {
    try {
      const data = {};
      return this.parseAnimation(data, filePath);
    } catch (error) {
      console.error("Failed to import animation:", error);
      return null;
    }
  }

  validateFile(filePath: string): boolean {
    const extension = filePath.split(".").pop()?.toLowerCase();
    return extension === this.format;
  }

  getSupportedFormats(): ImportFormat[] {
    return Object.values(ImportFormat);
  }

  clone(): AnimationImporter {
    const clone = new AnimationImporter(this.format);
    clone.scale = this.scale;
    clone.frameRate = this.frameRate;
    return clone;
  }
}
