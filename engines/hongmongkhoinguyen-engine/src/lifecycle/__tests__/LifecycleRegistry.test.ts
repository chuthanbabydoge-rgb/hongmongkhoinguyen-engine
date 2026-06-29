import { LifecycleRegistry } from "../LifecycleRegistry";
import { BaseLifecycle, LifecycleStatus } from "../Lifecycle";

class TestLifecycle extends BaseLifecycle {
  async initialize(): Promise<void> {
    this.setState("initializing");
    this.setState("created");
  }

  async load(): Promise<void> {
    this.setState("loading");
    this.setState("loaded");
  }

  async start(): Promise<void> {
    this.setState("starting");
    this.setState("running");
  }

  async stop(): Promise<void> {
    this.setState("stopping");
    this.setState("stopped");
  }

  async restart(): Promise<void> {
    this.setState("restarting");
  }

  async destroy(): Promise<void> {
    this.setState("destroyed");
  }
}

describe("LifecycleRegistry", () => {
  let registry: LifecycleRegistry;
  let lifecycle: TestLifecycle;

  beforeEach(() => {
    registry = new LifecycleRegistry();
    lifecycle = new TestLifecycle();
  });

  test("should register a lifecycle", () => {
    registry.register("test", lifecycle);
    expect(registry.find("test")).toBe(lifecycle);
  });

  test("should remove a lifecycle", () => {
    registry.register("test", lifecycle);
    registry.remove("test");
    expect(registry.find("test")).toBeUndefined();
  });

  test("should find a lifecycle", () => {
    registry.register("test", lifecycle);
    const found = registry.find("test");
    expect(found).toBe(lifecycle);
  });

  test("should list all lifecycles", () => {
    const lifecycle2 = new TestLifecycle();
    registry.register("test1", lifecycle);
    registry.register("test2", lifecycle2);
    const list = registry.list();
    expect(list).toHaveLength(2);
    expect(list).toContain(lifecycle);
    expect(list).toContain(lifecycle2);
  });

  test("should check if lifecycle exists", () => {
    registry.register("test", lifecycle);
    expect(registry.has("test")).toBe(true);
    expect(registry.has("nonexistent")).toBe(false);
  });

  test("should clear all lifecycles", () => {
    registry.register("test", lifecycle);
    registry.clear();
    expect(registry.size()).toBe(0);
  });

  test("should return correct size", () => {
    const lifecycle2 = new TestLifecycle();
    registry.register("test1", lifecycle);
    registry.register("test2", lifecycle2);
    expect(registry.size()).toBe(2);
  });
});
