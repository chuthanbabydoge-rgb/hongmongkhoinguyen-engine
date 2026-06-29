import { LifecycleManager } from "../LifecycleManager";
import { BaseLifecycle } from "../Lifecycle";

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

describe("LifecycleManager", () => {
  let manager: LifecycleManager;
  let lifecycle1: TestLifecycle;
  let lifecycle2: TestLifecycle;

  beforeEach(async () => {
    manager = await LifecycleManager.create();
    lifecycle1 = new TestLifecycle();
    lifecycle2 = new TestLifecycle();
  });

  test("should register a lifecycle", () => {
    manager.register("test", lifecycle1);
    expect(manager.find("test")).toBe(lifecycle1);
  });

  test("should remove a lifecycle", () => {
    manager.register("test", lifecycle1);
    manager.remove("test");
    expect(manager.find("test")).toBeUndefined();
  });

  test("should find a lifecycle", () => {
    manager.register("test", lifecycle1);
    const found = manager.find("test");
    expect(found).toBe(lifecycle1);
  });

  test("should list all lifecycles", () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    const list = manager.list();
    expect(list).toHaveLength(2);
  });

  test("should initialize all lifecycles", async () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.initializeAll();
    expect(lifecycle1.status().state).toBe("created");
    expect(lifecycle2.status().state).toBe("created");
  });

  test("should load all lifecycles", async () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.loadAll();
    expect(lifecycle1.status().state).toBe("loaded");
    expect(lifecycle2.status().state).toBe("loaded");
  });

  test("should start all lifecycles", async () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.startAll();
    expect(lifecycle1.status().state).toBe("running");
    expect(lifecycle2.status().state).toBe("running");
  });

  test("should stop all lifecycles", async () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await lifecycle1.start();
    await lifecycle2.start();
    await manager.stopAll();
    expect(lifecycle1.status().state).toBe("stopped");
    expect(lifecycle2.status().state).toBe("stopped");
  });

  test("should restart all lifecycles", async () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.restartAll();
    expect(lifecycle1.status().state).toBe("restarting");
    expect(lifecycle2.status().state).toBe("restarting");
  });

  test("should destroy all lifecycles", async () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    await manager.destroyAll();
    expect(lifecycle1.status().state).toBe("destroyed");
    expect(lifecycle2.status().state).toBe("destroyed");
  });

  test("should return status of all lifecycles", () => {
    manager.register("test1", lifecycle1);
    manager.register("test2", lifecycle2);
    const status = manager.status();
    expect(status).toHaveLength(2);
    expect(status[0].status.state).toBe("created");
    expect(status[1].status.state).toBe("created");
  });
});
