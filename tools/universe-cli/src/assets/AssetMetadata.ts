export interface AssetMetadata {
  width?: number;
  height?: number;
  depth?: number;
  channels?: number;
  format?: string;
  quality?: number;
  bitrate?: number;
  framerate?: number;
  duration?: number;
  sampleRate?: number;
  channelsAudio?: number;
  vertexCount?: number;
  faceCount?: number;
  boneCount?: number;
  animationCount?: number;
  frameCount?: number;
  language?: string;
  encoding?: string;
  compression?: string;
  custom?: Record<string, unknown>;
}

export class AssetMetadataParser {
  static parse(data: unknown): AssetMetadata {
    return data as AssetMetadata;
  }

  static stringify(metadata: AssetMetadata): string {
    return JSON.stringify(metadata, null, 2);
  }
}
