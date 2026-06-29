import { AudioBus } from "./AudioBus.js";

export class AudioMixer {
  id: string;
  name: string;
  masterVolume: number;
  mute: boolean;
  buses: Map<string, AudioBus>;
  snapshots: Map<string, any>;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.masterVolume = 1.0;
    this.mute = false;
    this.buses = new Map();
    this.snapshots = new Map();
  }

  async initialize(): Promise<void> {
    this.addBus(new AudioBus("master", "Master"));
    this.addBus(new AudioBus("music", "Music"));
    this.addBus(new AudioBus("sfx", "SFX"));
    this.addBus(new AudioBus("voice", "Voice"));
    this.addBus(new AudioBus("ambient", "Ambient"));
    this.addBus(new AudioBus("ui", "UI"));
  }

  async shutdown(): Promise<void> {
    this.buses.clear();
    this.snapshots.clear();
  }

  addBus(bus: AudioBus): void {
    this.buses.set(bus.id, bus);
  }

  removeBus(id: string): void {
    this.buses.delete(id);
  }

  getBus(id: string): AudioBus | undefined {
    return this.buses.get(id);
  }

  getAllBuses(): AudioBus[] {
    return Array.from(this.buses.values());
  }

  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }

  getMasterVolume(): number {
    return this.mute ? 0 : this.masterVolume;
  }

  setMute(mute: boolean): void {
    this.mute = mute;
  }

  isMuted(): boolean {
    return this.mute;
  }

  createSnapshot(name: string): void {
    const snapshot: any = {
      masterVolume: this.masterVolume,
      mute: this.mute,
      buses: {}
    };

    for (const [id, bus] of this.buses) {
      snapshot.buses[id] = {
        volume: bus.volume,
        mute: bus.mute,
        solo: bus.solo
      };
    }

    this.snapshots.set(name, snapshot);
  }

  applySnapshot(name: string): void {
    const snapshot = this.snapshots.get(name);
    if (snapshot) {
      this.masterVolume = snapshot.masterVolume;
      this.mute = snapshot.mute;

      for (const [id, busData] of Object.entries(snapshot.buses)) {
        const bus = this.buses.get(id);
        if (bus) {
          bus.volume = (busData as any).volume;
          bus.mute = (busData as any).mute;
          bus.solo = (busData as any).solo;
        }
      }
    }
  }

  update(deltaTime: number): void {
    for (const bus of this.buses.values()) {
      bus.update(deltaTime);
    }
  }

  clone(): AudioMixer {
    const clone = new AudioMixer(this.id, this.name);
    clone.masterVolume = this.masterVolume;
    clone.mute = this.mute;
    for (const bus of this.buses.values()) {
      clone.addBus(bus.clone());
    }
    return clone;
  }
}
