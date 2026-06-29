import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { NetworkManager } from "../NetworkManager.js";
import { NetworkSettings } from "../NetworkSettings.js";

describe("NetworkManager", () => {
  let manager: NetworkManager;

  beforeEach(() => {
    manager = NetworkManager.getInstance();
  });

  afterEach(async () => {
    await manager.shutdown();
  });

  it("should be a singleton", () => {
    const instance1 = NetworkManager.getInstance();
    const instance2 = NetworkManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should initialize with default settings", async () => {
    await manager.initialize();
    expect(manager.getState()).toBeDefined();
    await manager.shutdown();
  });

  it("should shutdown cleanly", async () => {
    await manager.initialize();
    await manager.shutdown();
    expect(manager.getState()).toBe("disconnected");
  });

  it("should get and set settings", () => {
    const settings = new NetworkSettings();
    settings.setTickRate(60);
    manager.setSettings(settings);
    const retrievedSettings = manager.getSettings();
    expect(retrievedSettings.getTickRate()).toBe(60);
  });

  it("should get network state", () => {
    const state = manager.getState();
    expect(state).toBeDefined();
  });

  it("should get network role", () => {
    const role = manager.getRole();
    expect(role).toBeDefined();
  });
});
