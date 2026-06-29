import { LifecycleExecutor } from "../LifecycleExecutor.js";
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

describe("LifecycleExecutor", () => {
  let executor: LifecycleExecutor;

  beforeEach(() => {
    executor = new LifecycleExecutor();
  });

  test("should execute lifecycle action", async () => {
    const lifecycle = new TestLifecycle();
    await executor.execute(lifecycle, "start");
    expect(lifecycle.status().state).toBe("running");
  });

  test("should execute action on all lifecycles", async () => {
    const lifecycle1 = new TestLifecycle();
    const lifecycle2 = new TestLifecycle();
    await executor.executeAll([lifecycle1, lifecycle2], "start");
    expect(lifecycle1.status().state).toBe("running");
    expect(lifecycle2.status().state).toBe("running");
  });

  test("should handle failed lifecycle action", async () => {
    class FailingLifecycle extends BaseLifecycle {
      async initialize(): Promise<void> {
        throw new Error("Failed");
      }

      async load(): Promise<void> {}
      async start(): Promise<void> {}
      async stop(): Promise<void> {}
      async restart(): Promise<void> {}
      async destroy(): Promise<void> {}
    }

    const lifecycle = new FailingLifecycle();
    await expect(executor.execute(lifecycle, "initialize")).rejects.toThrow("Failed");
  });

  test("should rollback on failure", async () => {
    class FailingLifecycle extends BaseLifecycle {
      async initialize(): Promise<void> {
        throw new Error("Failed");
      }

      async load(): Promise<void> {}
      async start(): Promise<void> {}
      async stop(): Promise<void> {}
      async restart(): Promise<void> {}
      async destroy(): Promise<void> {}
    }

    const lifecycle = new FailingLifecycle();
    try {
      await executor.execute(lifecycle, "initialize");
    } catch {
      await executor.rollback(lifecycle, "initialize");
    }
    expect(lifecycle.status().state).toBe("created");
  });
});
