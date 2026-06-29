import { AudioClip } from "./AudioClip.js";
import { AudioType, AudioFormat } from "./Audio.js";

export enum ImportFormat {
  WAV = "wav",
  MP3 = "mp3",
  OGG = "ogg",
  FLAC = "flac",
  AAC = "aac"
}

export class AudioImporter {
  private format: ImportFormat;
  private scale: number;

  constructor(format: ImportFormat = ImportFormat.WAV) {
    this.format = format;
    this.scale = 1.0;
  }

  setFormat(format: ImportFormat): void {
    this.format = format;
  }

  getFormat(): ImportFormat {
    return this.format;
  }

  setScale(scale: number): void {
    this.scale = scale;
  }

  getScale(): number {
    return this.scale;
  }

  async import(filePath: string): Promise<AudioClip> {
    const id = this.generateId(filePath);
    const name = this.extractName(filePath);
    const type = this.detectType(filePath);
    const format = this.mapFormat(this.format);

    const clip = new AudioClip(id, name, type, format, 0);

    const data = await this.readFile(filePath);
    clip.load(data);

    return clip;
  }

  async importMultiple(filePaths: string[]): Promise<AudioClip[]> {
    const clips: AudioClip[] = [];
    for (const path of filePaths) {
      try {
        const clip = await this.import(path);
        clips.push(clip);
      } catch (error) {
        console.error(`Failed to import ${path}:`, error);
      }
    }
    return clips;
  }

  private generateId(filePath: string): string {
    return "audio_" + Buffer.from(filePath).toString("base64").substring(0, 16);
  }

  private extractName(filePath: string): string {
    const parts = filePath.split(/[/\\]/);
    return parts[parts.length - 1].replace(/\.[^.]+$/, "");
  }

  private detectType(filePath: string): AudioType {
    const lower = filePath.toLowerCase();
    if (lower.includes("music")) return AudioType.Music;
    if (lower.includes("sfx") || lower.includes("sound")) return AudioType.SFX;
    if (lower.includes("voice") || lower.includes("speech")) return AudioType.Voice;
    if (lower.includes("ambient") || lower.includes("bgm")) return AudioType.Ambient;
    if (lower.includes("ui")) return AudioType.UI;
    return AudioType.SFX;
  }

  private mapFormat(importFormat: ImportFormat): AudioFormat {
    switch (importFormat) {
      case ImportFormat.WAV: return AudioFormat.WAV;
      case ImportFormat.MP3: return AudioFormat.MP3;
      case ImportFormat.OGG: return AudioFormat.OGG;
      case ImportFormat.FLAC: return AudioFormat.FLAC;
      case ImportFormat.AAC: return AudioFormat.AAC;
      default: return AudioFormat.WAV;
    }
  }

  private async readFile(filePath: string): Promise<ArrayBuffer> {
    // File reading implementation
    return new ArrayBuffer(0);
  }

  clone(): AudioImporter {
    const clone = new AudioImporter(this.format);
    clone.scale = this.scale;
    return clone;
  }
}
