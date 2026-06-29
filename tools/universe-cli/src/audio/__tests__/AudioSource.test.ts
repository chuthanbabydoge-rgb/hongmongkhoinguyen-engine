import { describe, it, expect, beforeEach } from "vitest";
import { AudioSource } from "../AudioSource.js";
import { AudioClip } from "../AudioClip.js";
import { AudioType, AudioFormat } from "../Audio.js";

describe("AudioSource", () => {
  let source: AudioSource;
  let clip: AudioClip;

  beforeEach(() => {
    source = new AudioSource("source_id");
    clip = new AudioClip("clip_id", "Test Clip", AudioType.SFX, AudioFormat.WAV, 5.0);
  });

  it("should create an AudioSource instance with correct properties", () => {
    expect(source.id).toBe("source_id");
    expect(source.clip).toBeNull();
    expect(source.state).toBe("stopped");
    expect(source.volume).toBe(1.0);
    expect(source.pitch).toBe(1.0);
    expect(source.loop).toBe(false);
    expect(source.priority).toBe(0);
    expect(source.mute).toBe(false);
    expect(source.spatialBlend).toBe(0.0);
  });

  it("should set clip", () => {
    source.setClip(clip);
    expect(source.clip).toBe(clip);
  });

  it("should play", () => {
    source.setClip(clip);
    source.play();
    expect(source.state).toBe("playing");
  });

  it("should pause", () => {
    source.setClip(clip);
    source.play();
    source.pause();
    expect(source.state).toBe("paused");
  });

  it("should resume", () => {
    source.setClip(clip);
    source.play();
    source.pause();
    source.resume();
    expect(source.state).toBe("playing");
  });

  it("should stop", () => {
    source.setClip(clip);
    source.play();
    source.stop();
    expect(source.state).toBe("stopped");
  });

  it("should set and get volume", () => {
    source.setVolume(0.5);
    expect(source.getVolume()).toBe(0.5);
  });

  it("should clamp volume", () => {
    source.setVolume(1.5);
    expect(source.getVolume()).toBe(1.0);
    source.setVolume(-0.5);
    expect(source.getVolume()).toBe(0.0);
  });

  it("should set and get pitch", () => {
    source.setPitch(1.5);
    expect(source.getPitch()).toBe(1.5);
  });

  it("should clamp pitch", () => {
    source.setPitch(3.0);
    expect(source.getPitch()).toBe(2.0);
    source.setPitch(-1.0);
    expect(source.getPitch()).toBe(0.5);
  });

  it("should set loop", () => {
    source.setLoop(true);
    expect(source.isLooping()).toBe(true);
  });

  it("should set mute", () => {
    source.setMute(true);
    expect(source.isMuted()).toBe(true);
  });

  it("should set position", () => {
    source.setPosition(10, 20, 30);
    expect(source.position).toEqual({ x: 10, y: 20, z: 30 });
  });

  it("should set velocity", () => {
    source.setVelocity(1, 2, 3);
    expect(source.velocity).toEqual({ x: 1, y: 2, z: 3 });
  });

  it("should clone source", () => {
    source.setClip(clip);
    const clone = source.clone();
    expect(clone.id).toBe(source.id);
    expect(clone.volume).toBe(source.volume);
  });
});
