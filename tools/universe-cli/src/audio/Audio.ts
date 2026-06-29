export enum AudioType {
  Music = "music",
  SFX = "sfx",
  Voice = "voice",
  Ambient = "ambient",
  UI = "ui",
  Dialogue = "dialogue",
  Cutscene = "cutscene",
  Streaming = "streaming",
  Custom = "custom"
}

export enum AudioState {
  Stopped = "stopped",
  Playing = "playing",
  Paused = "paused",
  Loading = "loading",
  Error = "error"
}

export enum AudioFormat {
  WAV = "wav",
  MP3 = "mp3",
  OGG = "ogg",
  FLAC = "flac",
  AAC = "aac",
  PCM = "pcm",
  Streaming = "streaming",
  Compressed = "compressed"
}

export class Audio {
  id: string;
  name: string;
  type: AudioType;
  format: AudioFormat;
  state: AudioState;
  duration: number;
  volume: number;
  pitch: number;
  loop: boolean;
  priority: number;
  spatial: boolean;

  constructor(id: string, name: string, type: AudioType, format: AudioFormat, duration: number) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.format = format;
    this.duration = duration;
    this.state = AudioState.Stopped;
    this.volume = 1.0;
    this.pitch = 1.0;
    this.loop = false;
    this.priority = 0;
    this.spatial = false;
  }

  play(): void {
    this.state = AudioState.Playing;
  }

  pause(): void {
    this.state = AudioState.Paused;
  }

  resume(): void {
    if (this.state === AudioState.Paused) {
      this.state = AudioState.Playing;
    }
  }

  stop(): void {
    this.state = AudioState.Stopped;
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  setPitch(pitch: number): void {
    this.pitch = Math.max(0.1, Math.min(2, pitch));
  }

  setLoop(loop: boolean): void {
    this.loop = loop;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  setSpatial(spatial: boolean): void {
    this.spatial = spatial;
  }

  clone(): Audio {
    const clone = new Audio(this.id, this.name, this.type, this.format, this.duration);
    clone.volume = this.volume;
    clone.pitch = this.pitch;
    clone.loop = this.loop;
    clone.priority = this.priority;
    clone.spatial = this.spatial;
    return clone;
  }
}
