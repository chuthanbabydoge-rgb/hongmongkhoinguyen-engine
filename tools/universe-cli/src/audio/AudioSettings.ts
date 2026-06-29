export class AudioSettings {
  private masterVolume: number;
  private musicVolume: number;
  private sfxVolume: number;
  private voiceVolume: number;
  private ambientVolume: number;
  private uiVolume: number;
  private sampleRate: number;
  private bufferSize: number;
  private spatialAudioEnabled: boolean;
  private hrtfEnabled: boolean;
  private voiceChatEnabled: boolean;

  constructor() {
    this.masterVolume = 1.0;
    this.musicVolume = 1.0;
    this.sfxVolume = 1.0;
    this.voiceVolume = 1.0;
    this.ambientVolume = 1.0;
    this.uiVolume = 1.0;
    this.sampleRate = 44100;
    this.bufferSize = 2048;
    this.spatialAudioEnabled = true;
    this.hrtfEnabled = false;
    this.voiceChatEnabled = false;
  }

  setMasterVolume(volume: number): void {
    this.masterVolume = Math.max(0, Math.min(1, volume));
  }

  getMasterVolume(): number {
    return this.masterVolume;
  }

  setMusicVolume(volume: number): void {
    this.musicVolume = Math.max(0, Math.min(1, volume));
  }

  getMusicVolume(): number {
    return this.musicVolume;
  }

  setSFXVolume(volume: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, volume));
  }

  getSFXVolume(): number {
    return this.sfxVolume;
  }

  setVoiceVolume(volume: number): void {
    this.voiceVolume = Math.max(0, Math.min(1, volume));
  }

  getVoiceVolume(): number {
    return this.voiceVolume;
  }

  setAmbientVolume(volume: number): void {
    this.ambientVolume = Math.max(0, Math.min(1, volume));
  }

  getAmbientVolume(): number {
    return this.ambientVolume;
  }

  setUIVolume(volume: number): void {
    this.uiVolume = Math.max(0, Math.min(1, volume));
  }

  getUIVolume(): number {
    return this.uiVolume;
  }

  setSampleRate(sampleRate: number): void {
    this.sampleRate = sampleRate;
  }

  getSampleRate(): number {
    return this.sampleRate;
  }

  setBufferSize(bufferSize: number): void {
    this.bufferSize = bufferSize;
  }

  getBufferSize(): number {
    return this.bufferSize;
  }

  setSpatialAudioEnabled(enabled: boolean): void {
    this.spatialAudioEnabled = enabled;
  }

  isSpatialAudioEnabled(): boolean {
    return this.spatialAudioEnabled;
  }

  setHRTFEnabled(enabled: boolean): void {
    this.hrtfEnabled = enabled;
  }

  isHRTFEnabled(): boolean {
    return this.hrtfEnabled;
  }

  setVoiceChatEnabled(enabled: boolean): void {
    this.voiceChatEnabled = enabled;
  }

  isVoiceChatEnabled(): boolean {
    return this.voiceChatEnabled;
  }

  clone(): AudioSettings {
    const clone = new AudioSettings();
    clone.masterVolume = this.masterVolume;
    clone.musicVolume = this.musicVolume;
    clone.sfxVolume = this.sfxVolume;
    clone.voiceVolume = this.voiceVolume;
    clone.ambientVolume = this.ambientVolume;
    clone.uiVolume = this.uiVolume;
    clone.sampleRate = this.sampleRate;
    clone.bufferSize = this.bufferSize;
    clone.spatialAudioEnabled = this.spatialAudioEnabled;
    clone.hrtfEnabled = this.hrtfEnabled;
    clone.voiceChatEnabled = this.voiceChatEnabled;
    return clone;
  }
}
