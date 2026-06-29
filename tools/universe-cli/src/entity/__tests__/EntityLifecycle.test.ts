import { EntityLifecycleManager } from "../EntityLifecycle.js";

describe("EntityLifecycleManager", () => {
  test("should create lifecycle manager", () => {
    const lifecycle = new EntityLifecycleManager();
    expect(lifecycle).toBeDefined();
  });

  test("should have initial state", () => {
    const lifecycle = new EntityLifecycleManager();
    expect(lifecycle.getState()).toBe("Created");
  });

  test("should transition states", () => {
    const lifecycle = new EntityLifecycleManager();
    const success = lifecycle.transition("Loaded");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Loaded");
  });

  test("should track history", () => {
    const lifecycle = new EntityLifecycleManager();
    lifecycle.transition("Loaded");
    const history = lifecycle.getHistory();
    expect(history).toContain("Created");
    expect(history).toContain("Loaded");
  });

  test("should support saved state", () => {
    const lifecycle = new EntityLifecycleManager();
    lifecycle.transition("Loaded");
    lifecycle.transition("Validated");
    lifecycle.transition("Active");
    const success = lifecycle.transition("Saved");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Saved");
  });
});
