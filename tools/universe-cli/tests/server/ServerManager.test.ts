import { describe, it, expect, beforeEach } from "vitest";
import { ServerManager } from "../../src/server/ServerManager.js";

describe("ServerManager", () => {
  let manager: ServerManager;

  beforeEach(() => {
    manager = ServerManager.getInstance();
    manager.initialize();
  });

  it("should return singleton instance", () => {
    const instance1 = ServerManager.getInstance();
    const instance2 = ServerManager.getInstance();
    expect(instance1).toBe(instance2);
  });

  it("should initialize successfully", () => {
    expect(manager.isInitialized()).toBe(true);
  });

  it("should shutdown successfully", () => {
    manager.shutdown();
    expect(manager.isInitialized()).toBe(false);
  });

  it("should provide registry", () => {
    const registry = manager.getRegistry();
    expect(registry).toBeDefined();
  });

  it("should provide context", () => {
    const context = manager.getContext();
    expect(context).toBeDefined();
  });

  it("should provide statistics", () => {
    const stats = manager.getStatistics();
    expect(stats).toBeDefined();
  });

  it("should provide profiler", () => {
    const profiler = manager.getProfiler();
    expect(profiler).toBeDefined();
  });

  it("should provide validator", () => {
    const validator = manager.getValidator();
    expect(validator).toBeDefined();
  });

  it("should provide logger", () => {
    const logger = manager.getLogger();
    expect(logger).toBeDefined();
  });
});
