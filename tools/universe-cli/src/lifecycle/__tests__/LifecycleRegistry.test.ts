import { LifecycleRegistry } from "../LifecycleRegistry.js";
import { BaseLifecycle } from "../Lifecycle.js";

class TestLifecycle extends BaseLifecycle {
  async initialize(): Promise<void> {
    this.setState("initializing");
    this.setState("loaded");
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
    this.setState("running");
  }

  async destroy(): Promise<void> {
    this.setState("destroyed");
  }
}

describe("LifecycleRegistry", () => {
  let registry: LifecycleRegistry;

  beforeEach(() => {
    registry = new LifecycleRegistry();
  });

  test("should register lifecycle", () => {
    const lifecycle = new TestLifecycle();
    registry.register("test", lifecycle);
    expect(registry.find("test")).toBe(lifecycle);
  });

  test("should remove lifecycle", () => {
    const lifecycle = new TestLifecycle();
    registry.register("test", lifecycle);
    registry.remove("test");
    expect(registry.find("test")).toBeUndefined();
  });

  test("should list all lifecycles", () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    registry.register("test1", lifecycle1);
    registry.register("test2", lifecycle2);
    const list = registry.list();
    expect(list).toHaveLength(2);
    expect(list).toContain(lifecycle1);
    expect(list).toContain(lifecycle2);
  });

  test("should return undefined for non-existent lifecycle", () => {
    expect(registry.find("nonexistent")).toBeUndefined();
  });
});
