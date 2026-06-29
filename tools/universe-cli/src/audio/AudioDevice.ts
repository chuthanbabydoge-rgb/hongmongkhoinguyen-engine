export enum DeviceType {
  Input = "input",
  Output = "output"
}

export class AudioDevice {
  id: string;
  name: string;
  type: DeviceType;
  sampleRate: number;
  channels: number;
  bufferSize: number;
  enabled: boolean;
  default: boolean;

  constructor(
    id: string,
    name: string,
    type: DeviceType,
    sampleRate: number = 44100,
    channels: number = 2
  ) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.sampleRate = sampleRate;
    this.channels = channels;
    this.bufferSize = 2048;
    this.enabled = true;
    this.default = false;
  }

  setId(id: string): void {
    this.id = id;
  }

  getId(): string {
    return this.id;
  }

  setName(name: string): void {
    this.name = name;
  }

  getName(): string {
    return this.name;
  }

  setType(type: DeviceType): void {
    this.type = type;
  }

  getType(): DeviceType {
    return this.type;
  }

  setSampleRate(sampleRate: number): void {
    this.sampleRate = sampleRate;
  }

  getSampleRate(): number {
    return this.sampleRate;
  }

  setChannels(channels: number): void {
    this.channels = channels;
  }

  getChannels(): number {
    return this.channels;
  }

  setBufferSize(bufferSize: number): void {
    this.bufferSize = bufferSize;
  }

  getBufferSize(): number {
    return this.bufferSize;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setDefault(isDefault: boolean): void {
    this.default = isDefault;
  }

  isDefault(): boolean {
    return this.default;
  }

  clone(): AudioDevice {
    const clone = new AudioDevice(this.id, this.name, this.type, this.sampleRate, this.channels);
    clone.bufferSize = this.bufferSize;
    clone.enabled = this.enabled;
    clone.default = this.default;
    return clone;
  }
}
