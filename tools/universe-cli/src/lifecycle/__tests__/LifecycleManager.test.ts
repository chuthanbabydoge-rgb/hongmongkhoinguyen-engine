import { LifecycleManager } from "../LifecycleManager.js";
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

describe("LifecycleManager", () => {
  let manager: LifecycleManager;

  beforeEach(() => {
    manager = new LifecycleManager();
  });

  test("should register lifecycle", () => {
    const lifecycle = new TestLifecycle();
    manager.register("test", lifecycle);
    expect(manager.find("test")).toBe(lifecycle);
  });

  test("should remove lifecycle", () => {
    const lifecycle = new TestLifecycle();
    manager.register("test", lifecycle);
    manager.remove("test");
    expect(manager.find("test")).toBeUndefined();
  });

  test("should initialize all lifecycles", async () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.initializeAll();
    expect(lifecycle1.status().state).toBe("loaded");
    expect(lifecycle2.status().state).toBe("loaded");
  });

  test("should start all lifecycles", async () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.startAll();
    expect(lifecycle1.status().state).toBe("running");
    expect(lifecycle2.status().state).toBe("running");
  });

  test("should stop all lifecycles", async () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await lifecycle1.start();
    await lifecycle2.start();
    await manager.stopAll();
    expect(lifecycle1.status().state).toBe("stopped");
    expect(lifecycle2.status().state).toBe("stopped");
  });

  test("should restart all lifecycles", async () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await lifecycle1.start();
    await lifecycle2.start();
    await manager.restartAll();
    expect(lifecycle1.status().state).toBe("running");
    expect(lifecycle2.status().state).toBe("running");
  });

  test("should destroy all lifecycles", async () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.destroyAll();
    expect(lifecycle1.status().state).toBe("destroyed");
    expect(lifecycle2.status().state).toBe("destroyed");
  });

  test("should return status for all lifecycles", () => {
    const lifecycle = new TestLifecycle();
    manager.register("test", lifecycle);
    const status = manager.status();
    expect(status).toHaveLength(1);
    expect(status[0].status.state).toBe("created");
  });
});
