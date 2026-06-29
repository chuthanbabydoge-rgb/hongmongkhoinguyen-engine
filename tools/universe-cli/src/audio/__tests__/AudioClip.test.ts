import { describe, it, expect, beforeEach } from "vitest";
import { AudioClip, AudioType, AudioFormat } from "../AudioClip.js";

describe("AudioClip", () => {
  let clip: AudioClip;

  beforeEach(() => {
    clip = new AudioClip("clip_id", "Test Clip", AudioType.SFX, AudioFormat.MP3, 5.0, 44100, 2);
  });

  it("should create an AudioClip instance with correct properties", () => {
    expect(clip.id).toBe("clip_id");
    expect(clip.name).toBe("Test Clip");
    expect(clip.type).toBe(AudioType.SFX);
    expect(clip.format).toBe(AudioFormat.MP3);
    expect(clip.duration).toBe(5.0);
    expect(clip.sampleRate).toBe(44100);
    expect(clip.channels).toBe(2);
    expect(clip.streaming).toBe(false);
    expect(clip.compressed).toBe(false);
    expect(clip.loaded).toBe(false);
  });

  it("should load audio data", () => {
    const data = new ArrayBuffer(1024);
    clip.load(data);
    expect(clip.isLoaded()).toBe(true);
    expect(clip.data).toBe(data);
  });

  it("should unload audio data", () => {
    const data = new ArrayBuffer(1024);
    clip.load(data);
    clip.unload();
    expect(clip.isLoaded()).toBe(false);
    expect(clip.data).toBeNull();
  });

  it("should set streaming flag", () => {
    clip.setStreaming(true);
    expect(clip.isStreaming()).toBe(true);
  });

  it("should set compressed flag", () => {
    clip.setCompressed(true);
    expect(clip.isCompressed()).toBe(true);
  });

  it("should calculate size", () => {
    const data = new ArrayBuffer(1024);
    clip.load(data);
    expect(clip.getSize()).toBe(1024);
  });

  it("should clone clip", () => {
    const data = new ArrayBuffer(1024);
    clip.load(data);
    const clone = clip.clone();
    expect(clone.id).toBe(clip.id);
    expect(clone.name).toBe(clip.name);
    expect(clone.type).toBe(clip.type);
  });
});
