import { WorldLifecycleManager } from "../WorldLifecycle.js";

describe("WorldLifecycleManager", () => {
  test("should create lifecycle manager", () => {
    const lifecycle = new WorldLifecycleManager();
    expect(lifecycle).toBeDefined();
  });

  test("should have initial state", () => {
    const lifecycle = new WorldLifecycleManager();
    expect(lifecycle.getState()).toBe("Created");
  });

  test("should transition states", () => {
    const lifecycle = new WorldLifecycleManager();
    const success = lifecycle.transition("Loaded");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Loaded");
  });

  test("should track history", () => {
    const lifecycle = new WorldLifecycleManager();
    lifecycle.transition("Loaded");
    const history = lifecycle.getHistory();
    expect(history).toContain("Created");
    expect(history).toContain("Loaded");
  });

  test("should support streaming state", () => {
    const lifecycle = new WorldLifecycleManager();
    lifecycle.transition("Loaded");
    lifecycle.transition("Opened");
    lifecycle.transition("Running");
    const success = lifecycle.transition("Streaming");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Streaming");
  });
});
