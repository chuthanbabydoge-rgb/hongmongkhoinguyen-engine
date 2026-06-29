import { PluginLifecycleManager } from "../PluginLifecycle.js";

describe("PluginLifecycleManager", () => {
  test("should transition from unloaded to loaded", () => {
    const manager = new PluginLifecycleManager();
    const result = manager.transition("test-plugin", "unloaded", "loaded");
    expect(result).toBe(true);
    expect(manager.getCurrentState("test-plugin")).toBe("loaded");
  });

  test("should transition from loaded to activated", () => {
    const manager = new PluginLifecycleManager();
    manager.transition("test-plugin", "unloaded", "loaded");
    const result = manager.transition("test-plugin", "loaded", "activated");
    expect(result).toBe(true);
    expect(manager.getCurrentState("test-plugin")).toBe("activated");
  });

  test("should reject invalid transition", () => {
    const manager = new PluginLifecycleManager();
    const result = manager.transition("test-plugin", "unloaded", "activated");
    expect(result).toBe(false);
  });

  test("should record state history", () => {
    const manager = new PluginLifecycleManager();
    manager.transition("test-plugin", "unloaded", "loaded");
    manager.transition("test-plugin", "loaded", "activated");
    const history = manager.getHistory("test-plugin");
    expect(history).toHaveLength(2);
  });
});
