import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { AudioMixer } from "../AudioMixer.js";

describe("AudioMixer", () => {
  let mixer: AudioMixer;

  beforeEach(async () => {
    mixer = new AudioMixer("test_mixer", "Test Mixer");
    await mixer.initialize();
  });

  afterEach(async () => {
    await mixer.shutdown();
  });

  it("should create mixer with correct properties", () => {
    expect(mixer.id).toBe("test_mixer");
    expect(mixer.name).toBe("Test Mixer");
    expect(mixer.masterVolume).toBe(1.0);
    expect(mixer.mute).toBe(false);
  });

  it("should initialize with default buses", () => {
    const buses = mixer.getAllBuses();
    expect(buses.length).toBeGreaterThan(0);
  });

  it("should set master volume", () => {
    mixer.setMasterVolume(0.5);
    expect(mixer.getMasterVolume()).toBe(0.5);
  });

  it("should clamp master volume", () => {
    mixer.setMasterVolume(1.5);
    expect(mixer.getMasterVolume()).toBe(1.0);
    mixer.setMasterVolume(-0.5);
    expect(mixer.getMasterVolume()).toBe(0.0);
  });

  it("should mute and unmute", () => {
    mixer.setMute(true);
    expect(mixer.isMuted()).toBe(true);
    mixer.setMute(false);
    expect(mixer.isMuted()).toBe(false);
  });

  it("should get bus by id", () => {
    const bus = mixer.getBus("master");
    expect(bus).toBeDefined();
  });

  it("should add and remove bus", () => {
    const bus = mixer.getBus("music");
    expect(bus).toBeDefined();
    mixer.removeBus("music");
    expect(mixer.getBus("music")).toBeUndefined();
  });

  it("should create snapshot", () => {
    mixer.createSnapshot("test_snapshot");
    const snapshots = mixer.snapshots;
    expect(snapshots.has("test_snapshot")).toBe(true);
  });

  it("should apply snapshot", () => {
    mixer.setMasterVolume(0.5);
    mixer.createSnapshot("test_snapshot");
    mixer.setMasterVolume(1.0);
    mixer.applySnapshot("test_snapshot");
    expect(mixer.getMasterVolume()).toBe(0.5);
  });

  it("should clone mixer", () => {
    const clone = mixer.clone();
    expect(clone.id).toBe(mixer.id);
    expect(clone.name).toBe(mixer.name);
  });
});
