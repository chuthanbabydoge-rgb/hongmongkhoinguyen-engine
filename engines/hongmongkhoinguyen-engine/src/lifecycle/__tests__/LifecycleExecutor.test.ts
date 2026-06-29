import { LifecycleExecutor } from "../LifecycleExecutor";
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

describe("LifecycleExecutor", () => {
  let executor: LifecycleExecutor;
  let lifecycle: TestLifecycle;

  beforeEach(() => {
    executor = new LifecycleExecutor();
    lifecycle = new TestLifecycle();
  });

  test("should execute initialize action", async () => {
    await executor.execute(lifecycle, "initialize");
    expect(lifecycle.status().state).toBe("created");
  });

  test("should execute load action", async () => {
    await executor.execute(lifecycle, "load");
    expect(lifecycle.status().state).toBe("loaded");
  });

  test("should execute start action", async () => {
    await executor.execute(lifecycle, "start");
    expect(lifecycle.status().state).toBe("running");
  });

  test("should execute stop action", async () => {
    await lifecycle.start();
    await executor.execute(lifecycle, "stop");
    expect(lifecycle.status().state).toBe("stopped");
  });

  test("should execute restart action", async () => {
    await executor.execute(lifecycle, "restart");
    expect(lifecycle.status().state).toBe("restarting");
  });

  test("should execute destroy action", async () => {
    await executor.execute(lifecycle, "destroy");
    expect(lifecycle.status().state).toBe("destroyed");
  });

  test("should execute action on all lifecycles", async () => {
    const lifecycle2 = new TestLifecycle();
    await executor.executeAll([lifecycle, lifecycle2], "start");
    expect(lifecycle.status().state).toBe("running");
    expect(lifecycle2.status().state).toBe("running");
  });

  test("should handle errors during execution", async () => {
    class FailingLifecycle extends BaseLifecycle {
      async initialize(): Promise<void> {
        throw new Error("Test error");
      }
      async load(): Promise<void> {}
      async start(): Promise<void> {}
      async stop(): Promise<void> {}
      async restart(): Promise<void> {}
      async destroy(): Promise<void> {}
    }
    const failingLifecycle = new FailingLifecycle();
    await expect(executor.execute(failingLifecycle, "initialize")).rejects.toThrow("Test error");
  });

  test("should rollback on error", async () => {
    await lifecycle.start();
    await executor.rollback(lifecycle, "start");
    expect(lifecycle.status().state).toBe("stopped");
  });
});
