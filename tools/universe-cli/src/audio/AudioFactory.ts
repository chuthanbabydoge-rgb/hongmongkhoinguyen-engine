import { Audio, AudioType, AudioFormat } from "./Audio.js";
import { AudioClip } from "./AudioClip.js";
import { AudioSource } from "./AudioSource.js";
import { AudioListener, ListenerType } from "./AudioListener.js";
import { AudioMixer } from "./AudioMixer.js";
import { AudioBus } from "./AudioBus.js";
import { AudioEffect, EffectType } from "./AudioEffect.js";

export class AudioFactory {
  static createAudio(
    id: string,
    name: string,
    type: AudioType,
    format: AudioFormat,
    duration: number
  ): Audio {
    return new Audio(id, name, type, format, duration);
  }

  static createAudioClip(
    id: string,
    name: string,
    type: AudioType,
    format: AudioFormat,
    duration: number,
    sampleRate: number = 44100,
    channels: number = 2
  ): AudioClip {
    return new AudioClip(id, name, type, format, duration, sampleRate, channels);
  }

  static createAudioSource(id: string): AudioSource {
    return new AudioSource(id);
  }

  static createAudioListener(id: string, type: ListenerType = ListenerType.Main): AudioListener {
    return new AudioListener(id, type);
  }

  static createAudioMixer(id: string, name: string): AudioMixer {
    return new AudioMixer(id, name);
  }

  static createAudioBus(id: string, name: string): AudioBus {
    return new AudioBus(id, name);
  }

  static createAudioEffect(type: EffectType): AudioEffect {
    return new AudioEffect(type);
  }

  static createAudioEffectByType(type: string): AudioEffect {
    return new AudioEffect(type as EffectType);
  }

  static createDefaultAudioClip(name: string): AudioClip {
    return new AudioClip(
      "default_" + name,
      name,
      AudioType.SFX,
      AudioFormat.WAV,
      1.0,
      44100,
      2
    );
  }

  static createDefaultAudioSource(): AudioSource {
    return new AudioSource("default_source");
  }

  static createDefaultAudioListener(): AudioListener {
    return new AudioListener("main", ListenerType.Main);
  }

  static createDefaultAudioMixer(): AudioMixer {
    return new AudioMixer("default_mixer", "Default Mixer");
  }
}
