import { describe, it, expect, beforeEach } from "vitest";
import { MultiplayerManager } from "../../src/multiplayer/MultiplayerManager.js";

describe("MultiplayerManager", () => {
  let manager: MultiplayerManager;

  beforeEach(() => {
    manager = MultiplayerManager.getInstance();
    manager.shutdown();
  });

  it("should return singleton instance", () => {
    const instance1 = MultiplayerManager.getInstance();
    const instance2 = MultiplayerManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should initialize correctly", () => {
    expect(manager.isInitialized()).toBe(false);
    manager.initialize();
    expect(manager.isInitialized()).toBe(true);
  });

  it("should shutdown correctly", () => {
    manager.initialize();
    expect(manager.isInitialized()).toBe(true);
    manager.shutdown();
    expect(manager.isInitialized()).toBe(false);
  });

  it("should provide access to registry", () => {
    const registry = manager.getRegistry();
    expect(registry).toBeDefined();
  });

  it("should provide access to context", () => {
    const context = manager.getContext();
    expect(context).toBeDefined();
  });

  it("should provide access to statistics", () => {
    const stats = manager.getStatistics();
    expect(stats).toBeDefined();
  });

  it("should provide access to profiler", () => {
    const profiler = manager.getProfiler();
    expect(profiler).toBeDefined();
  });

  it("should provide access to validator", () => {
    const validator = manager.getValidator();
    expect(validator).toBeDefined();
  });

  it("should provide access to logger", () => {
    const logger = manager.getLogger();
    expect(logger).toBeDefined();
  });
});
