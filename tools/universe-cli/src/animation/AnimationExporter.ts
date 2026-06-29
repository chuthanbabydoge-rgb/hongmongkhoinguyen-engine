import { AnimationClip } from "./AnimationClip.js";

export enum ExportFormat {
  FBX = "fbx",
  GLTF = "gltf",
  OBJ = "obj",
  COLLADA = "collada",
  BVH = "bvh",
  JSON = "json",
  Custom = "custom"
}

export class AnimationExporter {
  private format: ExportFormat;
  private scale: number;
  private includeRootMotion: boolean;
  private optimize: boolean;

  constructor(format: ExportFormat = ExportFormat.FBX) {
    this.format = format;
    this.scale = 1.0;
    this.includeRootMotion = true;
    this.optimize = true;
  }

  setFormat(format: ExportFormat): void {
    this.format = format;
  }

  getFormat(): ExportFormat {
    return this.format;
  }

  setScale(scale: number): void {
    this.scale = Math.max(0.001, scale);
  }

  getScale(): number {
    return this.scale;
  }

  setIncludeRootMotion(include: boolean): void {
    this.includeRootMotion = include;
  }

  shouldIncludeRootMotion(): boolean {
    return this.includeRootMotion;
  }

  setOptimize(optimize: boolean): void {
    this.optimize = optimize;
  }

  shouldOptimize(): boolean {
    return this.optimize;
  }

  async export(clip: AnimationClip, filePath: string): Promise<boolean> {
    try {
      const data = this.serializeClip(clip);
      await this.writeFile(filePath, data);
      return true;
    } catch (error) {
      console.error("Failed to export animation:", error);
      return false;
    }
  }

  private serializeClip(clip: AnimationClip): any {
    return {
      name: clip.name,
      duration: clip.duration,
      frameRate: clip.getFrameRate(),
      curves: clip.getCurves()
    };
  }

  private async writeFile(filePath: string, data: any): Promise<void> {
  }

  exportSync(clip: AnimationClip, filePath: string): boolean {
    try {
      const data = this.serializeClip(clip);
      return true;
    } catch (error) {
      console.error("Failed to export animation:", error);
      return false;
    }
  }

  exportToString(clip: AnimationClip): string {
    const data = this.serializeClip(clip);
    return JSON.stringify(data, null, 2);
  }

  getSupportedFormats(): ExportFormat[] {
    return Object.values(ExportFormat);
  }

  clone(): AnimationExporter {
    const clone = new AnimationExporter(this.format);
    clone.scale = this.scale;
    clone.includeRootMotion = this.includeRootMotion;
    clone.optimize = this.optimize;
    return clone;
  }
}
