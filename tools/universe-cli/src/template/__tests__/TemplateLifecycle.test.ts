import { TemplateLifecycleManager } from "../TemplateLifecycle.js";

describe("TemplateLifecycleManager", () => {
  test("should transition states", () => {
    const lifecycle = new TemplateLifecycleManager();
    const success = lifecycle.transition("template-1", "created", "loaded");
    expect(success).toBe(true);
    expect(lifecycle.getState("template-1")).toBe("loaded");
  });

  test("should track history", () => {
    const lifecycle = new TemplateLifecycleManager();
    lifecycle.transition("template-1", "created", "loaded");
    lifecycle.transition("template-1", "loaded", "validated");
    const history = lifecycle.getHistory("template-1");
    expect(history).toEqual(["loaded", "validated"]);
  });

  test("should reject invalid transitions", () => {
    const lifecycle = new TemplateLifecycleManager();
    const success = lifecycle.transition("template-1", "created", "installed");
    expect(success).toBe(false);
  });
});
