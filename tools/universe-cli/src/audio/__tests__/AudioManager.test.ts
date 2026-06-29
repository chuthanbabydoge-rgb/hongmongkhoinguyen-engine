import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { AudioManager } from "../AudioManager.js";
import { AudioRegistry } from "../AudioRegistry.js";
import { AudioClip } from "../AudioClip.js";
import { AudioType, AudioFormat } from "../Audio.js";

describe("AudioManager", () => {
  let manager: AudioManager;

  beforeEach(async () => {
    manager = AudioManager.getInstance();
    await manager.initialize();
  });

  afterEach(async () => {
    await manager.shutdown();
  });

  it("should be a singleton", () => {
    const instance1 = AudioManager.getInstance();
    const instance2 = AudioManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should initialize", async () => {
    expect(manager.isInitialized()).toBe(true);
  });

  it("should create source", () => {
    const source = manager.createSource("test_source");
    expect(source.id).toBe("test_source");
    expect(manager.getSource("test_source")).toBe(source);
  });

  it("should destroy source", () => {
    manager.createSource("test_source");
    manager.destroySource("test_source");
    expect(manager.getSource("test_source")).toBeUndefined();
  });

  it("should create listener", () => {
    const listener = manager.createListener("test_listener");
    expect(listener.id).toBe("test_listener");
    expect(manager.getListener("test_listener")).toBe(listener);
  });

  it("should destroy listener", () => {
    manager.createListener("test_listener");
    manager.destroyListener("test_listener");
    expect(manager.getListener("test_listener")).toBeUndefined();
  });

  it("should set master volume", () => {
    manager.setMasterVolume(0.5);
    expect(manager.getMasterVolume()).toBe(0.5);
  });

  it("should mute and unmute", () => {
    manager.mute();
    expect(manager.isMuted()).toBe(true);
    manager.unmute();
    expect(manager.isMuted()).toBe(false);
  });

  it("should get registry", () => {
    const registry = manager.getRegistry();
    expect(registry).toBeInstanceOf(AudioRegistry);
  });

  it("should get mixer", () => {
    const mixer = manager.getMixer();
    expect(mixer).toBeDefined();
  });

  it("should get settings", () => {
    const settings = manager.getSettings();
    expect(settings).toBeDefined();
  });

  it("should get statistics", () => {
    const stats = manager.getStatistics();
    expect(stats).toBeDefined();
  });

  it("should get logger", () => {
    const logger = manager.getLogger();
    expect(logger).toBeDefined();
  });
});
