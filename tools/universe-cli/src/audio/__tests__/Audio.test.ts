import { describe, it, expect, beforeEach } from "vitest";
import { Audio, AudioType, AudioFormat, AudioState } from "../Audio.js";

describe("Audio", () => {
  let audio: Audio;

  beforeEach(() => {
    audio = new Audio("test_id", "Test Audio", AudioType.Music, AudioFormat.WAV, 10.5);
  });

  it("should create an Audio instance with correct properties", () => {
    expect(audio.id).toBe("test_id");
    expect(audio.name).toBe("Test Audio");
    expect(audio.type).toBe(AudioType.Music);
    expect(audio.format).toBe(AudioFormat.WAV);
    expect(audio.duration).toBe(10.5);
    expect(audio.state).toBe(AudioState.Stopped);
    expect(audio.volume).toBe(1.0);
    expect(audio.pitch).toBe(1.0);
    expect(audio.loop).toBe(false);
    expect(audio.priority).toBe(0);
    expect(audio.spatial).toBe(false);
  });

  it("should play audio", () => {
    audio.play();
    expect(audio.state).toBe(AudioState.Playing);
  });

  it("should pause audio", () => {
    audio.play();
    audio.pause();
    expect(audio.state).toBe(AudioState.Paused);
  });

  it("should stop audio", () => {
    audio.play();
    audio.stop();
    expect(audio.state).toBe(AudioState.Stopped);
  });

  it("should set and get volume", () => {
    audio.setVolume(0.5);
    expect(audio.getVolume()).toBe(0.5);
  });

  it("should clamp volume to valid range", () => {
    audio.setVolume(1.5);
    expect(audio.getVolume()).toBe(1.0);
    audio.setVolume(-0.5);
    expect(audio.getVolume()).toBe(0.0);
  });

  it("should set and get pitch", () => {
    audio.setPitch(1.5);
    expect(audio.getPitch()).toBe(1.5);
  });

  it("should clamp pitch to valid range", () => {
    audio.setPitch(3.0);
    expect(audio.getPitch()).toBe(2.0);
    audio.setPitch(-1.0);
    expect(audio.getPitch()).toBe(0.5);
  });

  it("should set loop", () => {
    audio.setLoop(true);
    expect(audio.isLooping()).toBe(true);
  });

  it("should set priority", () => {
    audio.setPriority(5);
    expect(audio.getPriority()).toBe(5);
  });

  it("should clone audio", () => {
    const clone = audio.clone();
    expect(clone.id).toBe(audio.id);
    expect(clone.name).toBe(audio.name);
    expect(clone.type).toBe(audio.type);
  });
});
