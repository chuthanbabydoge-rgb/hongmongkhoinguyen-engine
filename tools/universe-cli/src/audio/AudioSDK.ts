import { Audio, AudioType, AudioFormat, AudioState } from "./Audio.js";
import { AudioClip } from "./AudioClip.js";
import { AudioSource } from "./AudioSource.js";
import { AudioListener, ListenerType } from "./AudioListener.js";
import { AudioManager } from "./AudioManager.js";
import { AudioRegistry } from "./AudioRegistry.js";
import { AudioFactory } from "./AudioFactory.js";
import { AudioMixer } from "./AudioMixer.js";
import { AudioBus } from "./AudioBus.js";
import { AudioEffect, EffectType } from "./AudioEffect.js";
import { AudioDSP } from "./AudioDSP.js";
import { AudioFilter, FilterType } from "./AudioFilter.js";
import { AudioReverb } from "./AudioReverb.js";
import { AudioEcho } from "./AudioEcho.js";
import { AudioChorus } from "./AudioChorus.js";
import { AudioDistortion } from "./AudioDistortion.js";
import { AudioLowPass } from "./AudioLowPass.js";
import { AudioHighPass } from "./AudioHighPass.js";
import { SpatialAudio } from "./SpatialAudio.js";
import { HRTFProcessor } from "./HRTFProcessor.js";
import { OcclusionProcessor } from "./OcclusionProcessor.js";
import { VoiceManager } from "./VoiceManager.js";
import { VoiceChannel } from "./VoiceChannel.js";
import { VoiceRecorder } from "./VoiceRecorder.js";
import { StreamingAudio } from "./StreamingAudio.js";
import { StreamingBuffer } from "./StreamingBuffer.js";
import { AudioCache } from "./AudioCache.js";
import { AudioImporter, ImportFormat } from "./AudioImporter.js";
import { AudioExporter, ExportFormat } from "./AudioExporter.js";
import { AudioLoader } from "./AudioLoader.js";
import { AudioSerializer, SerializationFormat } from "./AudioSerializer.js";
import { AudioDevice, DeviceType } from "./AudioDevice.js";
import { AudioBackend, BackendType } from "./AudioBackend.js";
import { AudioSettings } from "./AudioSettings.js";
import { AudioStatistics } from "./AudioStatistics.js";
import { AudioProfiler } from "./AudioProfiler.js";
import { AudioContext } from "./AudioContext.js";
import { AudioValidator, ValidationSeverity } from "./AudioValidator.js";
import { AudioLogger, AudioLogLevel } from "./AudioLogger.js";

export class AudioSDK {
  private static instance: AudioSDK;
  private manager: AudioManager;
  private logger: AudioLogger;

  private constructor() {
    this.manager = AudioManager.getInstance();
    this.logger = new AudioLogger();
  }

  static getInstance(): AudioSDK {
    if (!AudioSDK.instance) {
      AudioSDK.instance = new AudioSDK();
    }
    return AudioSDK.instance;
  }

  getManager(): AudioManager {
    return this.manager;
  }

  getLogger(): AudioLogger {
    return this.logger;
  }

  async initialize(): Promise<void> {
    this.logger.info("Audio SDK initialized");
    await this.manager.initialize();
  }

  async shutdown(): Promise<void> {
    await this.manager.shutdown();
    this.logger.info("Audio SDK shutdown");
  }

  getVersion(): string {
    return "1.0.0";
  }
}

export {
  Audio,
  AudioType,
  AudioFormat,
  AudioState,
  AudioClip,
  AudioSource,
  AudioListener,
  ListenerType,
  AudioManager,
  AudioRegistry,
  AudioFactory,
  AudioMixer,
  AudioBus,
  AudioEffect,
  EffectType,
  AudioDSP,
  AudioFilter,
  FilterType,
  AudioReverb,
  AudioEcho,
  AudioChorus,
  AudioDistortion,
  AudioLowPass,
  AudioHighPass,
  SpatialAudio,
  HRTFProcessor,
  OcclusionProcessor,
  VoiceManager,
  VoiceChannel,
  VoiceRecorder,
  StreamingAudio,
  StreamingBuffer,
  AudioCache,
  AudioImporter,
  ImportFormat,
  AudioExporter,
  ExportFormat,
  AudioLoader,
  AudioSerializer,
  SerializationFormat,
  AudioDevice,
  DeviceType,
  AudioBackend,
  BackendType,
  AudioSettings,
  AudioStatistics,
  AudioProfiler,
  AudioContext,
  AudioValidator,
  ValidationSeverity,
  AudioLogger,
  AudioLogLevel
};
