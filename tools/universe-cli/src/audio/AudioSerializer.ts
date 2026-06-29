import { AudioClip } from "./AudioClip.js";

export enum SerializationFormat {
  JSON = "json",
  Binary = "binary",
  XML = "xml"
}

export class AudioSerializer {
  private format: SerializationFormat;

  constructor(format: SerializationFormat = SerializationFormat.JSON) {
    this.format = format;
  }

  setFormat(format: SerializationFormat): void {
    this.format = format;
  }

  getFormat(): SerializationFormat {
    return this.format;
  }

  serialize(clip: AudioClip): string | ArrayBuffer {
    switch (this.format) {
      case SerializationFormat.JSON:
        return this.serializeJSON(clip);
      case SerializationFormat.Binary:
        return this.serializeBinary(clip);
      case SerializationFormat.XML:
        return this.serializeXML(clip);
      default:
        return this.serializeJSON(clip);
    }
  }

  deserialize(data: string | ArrayBuffer): AudioClip {
    if (typeof data === "string") {
      if (this.format === SerializationFormat.JSON) {
        return this.deserializeJSON(data);
      } else if (this.format === SerializationFormat.XML) {
        return this.deserializeXML(data);
      }
    } else {
      return this.deserializeBinary(data);
    }
    throw new Error("Unsupported format");
  }

  private serializeJSON(clip: AudioClip): string {
    const obj = {
      id: clip.id,
      name: clip.name,
      type: clip.type,
      format: clip.format,
      duration: clip.duration,
      sampleRate: clip.sampleRate,
      channels: clip.channels,
      bitrate: clip.bitrate,
      streaming: clip.streaming,
      compressed: clip.compressed,
      loaded: clip.loaded
    };
    return JSON.stringify(obj);
  }

  private deserializeJSON(data: string): AudioClip {
    const obj = JSON.parse(data);
    const clip = new AudioClip(obj.id, obj.name, obj.type, obj.format, obj.duration, obj.sampleRate, obj.channels);
    clip.bitrate = obj.bitrate;
    clip.streaming = obj.streaming;
    clip.compressed = obj.compressed;
    return clip;
  }

  private serializeBinary(clip: AudioClip): ArrayBuffer {
    // Binary serialization implementation
    return new ArrayBuffer(0);
  }

  private deserializeBinary(data: ArrayBuffer): AudioClip {
    // Binary deserialization implementation
    return new AudioClip("temp", "temp", "sfx" as any, "wav" as any, 0);
  }

  private serializeXML(clip: AudioClip): string {
    // XML serialization implementation
    return "";
  }

  private deserializeXML(data: string): AudioClip {
    // XML deserialization implementation
    return new AudioClip("temp", "temp", "sfx" as any, "wav" as any, 0);
  }

  clone(): AudioSerializer {
    return new AudioSerializer(this.format);
  }
}
