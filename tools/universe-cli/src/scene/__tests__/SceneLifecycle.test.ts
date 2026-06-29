import { SceneLifecycleManager } from "../SceneLifecycle.js";

describe("SceneLifecycleManager", () => {
  test("should create lifecycle manager", () => {
    const lifecycle = new SceneLifecycleManager();
    expect(lifecycle).toBeDefined();
  });

  test("should have initial state", () => {
    const lifecycle = new SceneLifecycleManager();
    expect(lifecycle.getState()).toBe("Created");
  });

  test("should transition states", () => {
    const lifecycle = new SceneLifecycleManager();
    const success = lifecycle.transition("Loaded");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Loaded");
  });

  test("should track history", () => {
    const lifecycle = new SceneLifecycleManager();
    lifecycle.transition("Loaded");
    const history = lifecycle.getHistory();
    expect(history).toContain("Created");
    expect(history).toContain("Loaded");
  });
});
