import { FrameworkLifecycleManager } from "../FrameworkLifecycle.js";

describe("FrameworkLifecycleManager", () => {
  test("should transition states", () => {
    const lifecycle = new FrameworkLifecycleManager();
    const success = lifecycle.transition("framework-1", "created", "loaded");
    expect(success).toBe(true);
    expect(lifecycle.getState("framework-1")).toBe("loaded");
  });

  test("should track history", () => {
    const lifecycle = new FrameworkLifecycleManager();
    lifecycle.transition("framework-1", "created", "loaded");
    lifecycle.transition("framework-1", "loaded", "validated");
    const history = lifecycle.getHistory("framework-1");
    expect(history).toEqual(["loaded", "validated"]);
  });

  test("should reject invalid transitions", () => {
    const lifecycle = new FrameworkLifecycleManager();
    const success = lifecycle.transition("framework-1", "created", "running");
    expect(success).toBe(false);
  });
});
