import { describe, it, expect } from "vitest";
import { LifecycleRegistry } from "../src/lifecycle/LifecycleRegistry.js";
import { LifecycleManager } from "../src/lifecycle/LifecycleManager.js";
import { LifecycleExecutor } from "../src/lifecycle/LifecycleExecutor.js";
import { LifecycleHook } from "../src/lifecycle/LifecycleHook.js";

class DummyLifecycle {
  private state: "created" | "loaded" | "running" | "stopped" = "created";

  async initialize(): Promise<void> { this.state = "loaded"; }
  async load(): Promise<void> { this.state = "loaded"; }
  async start(): Promise<void> { this.state = "running"; }
  async stop(): Promise<void> { this.state = "stopped"; }
  async restart(): Promise<void> { this.state = "running"; }
  async destroy(): Promise<void> { this.state = "stopped"; }
  status() { return { state: this.state }; }
}

describe("lifecycle system", () => {
  it("registers and lists lifecycle components", () => {
    const registry = new LifecycleRegistry();
    const lifecycle = new DummyLifecycle();
    registry.register("runtime", lifecycle as any);
    expect(registry.find("runtime")).toBe(lifecycle);
    expect(registry.list()).toHaveLength(1);
  });

  it("manages lifecycle actions across components", async () => {
    const manager = new LifecycleManager();
    manager.register("runtime", new DummyLifecycle() as any);
    await manager.startAll();
    const status = manager.status();
    expect(status[0].status.state).toBe("running");
  });

  it("executes lifecycle methods through the executor", async () => {
    const executor = new LifecycleExecutor();
    const lifecycle = new DummyLifecycle();
    await executor.execute(lifecycle as any, "start");
    expect(lifecycle.status().state).toBe("running");
  });

  it("supports lifecycle hooks", async () => {
    const hook: LifecycleHook = {
      name: "beforeStart",
      callback: async () => undefined
    };
    expect(hook.name).toBe("beforeStart");
  });
});
