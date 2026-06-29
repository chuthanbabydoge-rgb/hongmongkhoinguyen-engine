import { ProjectLifecycleManager } from "../ProjectLifecycle.js";

describe("ProjectLifecycleManager", () => {
  test("should transition states", () => {
    const lifecycle = new ProjectLifecycleManager();
    const success = lifecycle.transition("project-1", "created", "loaded");
    expect(success).toBe(true);
    expect(lifecycle.getState("project-1")).toBe("loaded");
  });

  test("should track history", () => {
    const lifecycle = new ProjectLifecycleManager();
    lifecycle.transition("project-1", "created", "loaded");
    lifecycle.transition("project-1", "loaded", "validated");
    const history = lifecycle.getHistory("project-1");
    expect(history).toEqual(["loaded", "validated"]);
  });

  test("should reject invalid transitions", () => {
    const lifecycle = new ProjectLifecycleManager();
    const success = lifecycle.transition("project-1", "created", "running");
    expect(success).toBe(false);
  });
});
