import { describe, it, expect, beforeEach } from "vitest";
import { SpatialAudio } from "../SpatialAudio.js";
import { AudioSource } from "../AudioSource.js";
import { AudioListener, ListenerType } from "../AudioListener.js";

describe("SpatialAudio", () => {
  let spatial: SpatialAudio;
  let source: AudioSource;
  let listener: AudioListener;

  beforeEach(() => {
    spatial = new SpatialAudio();
    source = new AudioSource("source_id");
    listener = new AudioListener("listener_id", ListenerType.Main);
  });

  it("should create with default properties", () => {
    expect(spatial.isEnabled()).toBe(true);
    expect(spatial.isDopplerEnabled()).toBe(true);
    expect(spatial.getDistanceModel()).toBe("inverse");
    expect(spatial.getSpeedOfSound()).toBe(343);
  });

  it("should set enabled", () => {
    spatial.setEnabled(false);
    expect(spatial.isEnabled()).toBe(false);
  });

  it("should set doppler enabled", () => {
    spatial.setDopplerEnabled(false);
    expect(spatial.isDopplerEnabled()).toBe(false);
  });

  it("should set distance model", () => {
    spatial.setDistanceModel("linear");
    expect(spatial.getDistanceModel()).toBe("linear");
  });

  it("should set speed of sound", () => {
    spatial.setSpeedOfSound(300);
    expect(spatial.getSpeedOfSound()).toBe(300);
  });

  it("should calculate distance", () => {
    source.setPosition(10, 0, 0);
    listener.setPosition(0, 0, 0);
    const distance = spatial.calculateDistance(source, listener);
    expect(distance).toBe(10);
  });

  it("should calculate attenuation", () => {
    const attenuation = spatial.calculateAttenuation(5, 1, 10);
    expect(attenuation).toBeGreaterThan(0);
    expect(attenuation).toBeLessThanOrEqual(1);
  });

  it("should calculate doppler", () => {
    source.setVelocity(10, 0, 0);
    listener.setVelocity(0, 0, 0);
    const doppler = spatial.calculateDoppler(source, listener);
    expect(doppler).toBeGreaterThan(0);
  });

  it("should calculate panning", () => {
    source.setPosition(10, 0, 0);
    listener.setPosition(0, 0, 0);
    const forward = { x: 0, y: 0, z: 1 };
    const up = { x: 0, y: 1, z: 0 };
    listener.setOrientation(forward, up);
    const panning = spatial.calculatePanning(source, listener);
    expect(panning.left).toBeGreaterThanOrEqual(0);
    expect(panning.right).toBeGreaterThanOrEqual(0);
  });

  it("should clone spatial audio", () => {
    spatial.setEnabled(false);
    const clone = spatial.clone();
    expect(clone.enabled).toBe(spatial.enabled);
    expect(clone.dopplerEnabled).toBe(spatial.dopplerEnabled);
  });
});
