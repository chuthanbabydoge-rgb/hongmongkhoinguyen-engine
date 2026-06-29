import { AudioDevice, DeviceType } from "./AudioDevice.js";

export enum BackendType {
  Null = "null",
  OpenAL = "openal",
  FMOD = "fmod",
  Wwise = "wwise",
  WebAudio = "webaudio",
  OpenSL = "opensl",
  CoreAudio = "coreaudio",
  WASAPI = "wasapi"
}

export class AudioBackend {
  private type: BackendType;
  private initialized: boolean;
  private devices: Map<string, AudioDevice> = new Map();
  private currentInputDevice: AudioDevice | null = null;
  private currentOutputDevice: AudioDevice | null = null;

  constructor(type: BackendType = BackendType.Null) {
    this.type = type;
    this.initialized = false;
  }

  async initialize(): Promise<void> {
    if (this.initialized) {
      return;
    }

    await this.enumerateDevices();
    this.initialized = true;
  }

  async shutdown(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.devices.clear();
    this.currentInputDevice = null;
    this.currentOutputDevice = null;
    this.initialized = false;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  setType(type: BackendType): void {
    this.type = type;
  }

  getType(): BackendType {
    return this.type;
  }

  private async enumerateDevices(): Promise<void> {
    // Device enumeration implementation
  }

  addDevice(device: AudioDevice): void {
    this.devices.set(device.id, device);
  }

  removeDevice(id: string): void {
    this.devices.delete(id);
  }

  getDevice(id: string): AudioDevice | undefined {
    return this.devices.get(id);
  }

  getAllDevices(): AudioDevice[] {
    return Array.from(this.devices.values());
  }

  getInputDevices(): AudioDevice[] {
    return Array.from(this.devices.values()).filter(d => d.type === DeviceType.Input);
  }

  getOutputDevices(): AudioDevice[] {
    return Array.from(this.devices.values()).filter(d => d.type === DeviceType.Output);
  }

  getDefaultInputDevice(): AudioDevice | undefined {
    return this.getInputDevices().find(d => d.isDefault());
  }

  getDefaultOutputDevice(): AudioDevice | undefined {
    return this.getOutputDevices().find(d => d.isDefault());
  }

  setInputDevice(id: string): void {
    const device = this.devices.get(id);
    if (device && device.type === DeviceType.Input) {
      this.currentInputDevice = device;
    }
  }

  getInputDevice(): AudioDevice | null {
    return this.currentInputDevice;
  }

  setOutputDevice(id: string): void {
    const device = this.devices.get(id);
    if (device && device.type === DeviceType.Output) {
      this.currentOutputDevice = device;
    }
  }

  getOutputDevice(): AudioDevice | null {
    return this.currentOutputDevice;
  }

  clone(): AudioBackend {
    const clone = new AudioBackend(this.type);
    clone.devices = new Map(this.devices);
    clone.currentInputDevice = this.currentInputDevice;
    clone.currentOutputDevice = this.currentOutputDevice;
    return clone;
  }
}
