import { describe, it, expect } from "vitest";
import { RuntimeRegistry } from "../src/runtime/RuntimeRegistry.js";
import { RuntimeManager } from "../src/runtime/RuntimeManager.js";
import { RuntimePipeline } from "../src/runtime/RuntimePipeline.js";
import { RuntimeExecutor } from "../src/runtime/RuntimeExecutor.js";
import { RuntimeTask } from "../src/runtime/RuntimeTask.js";

class MockTask extends RuntimeTask {
  constructor(id: string, private readonly onExecute?: () => void | Promise<void>) {
    super({ id, name: id, description: id, priority: 1 });
  }

  async validate(): Promise<boolean> {
    return true;
  }

  async execute(): Promise<void> {
    if (this.onExecute) {
      await this.onExecute();
    }
  }

  async rollback(): Promise<void> {
    return undefined;
  }

  async dispose(): Promise<void> {
    return undefined;
  }
}

describe("runtime engine", () => {
  it("registers and lists runtime tasks", () => {
    const registry = new RuntimeRegistry();
    const task = new MockTask("build");

    registry.register(task);

    expect(registry.find("build")).toBe(task);
    expect(registry.list()).toHaveLength(1);
  });

  it("starts and stops the runtime manager", async () => {
    const manager = await RuntimeManager.create();

    await manager.start(process.cwd());
    expect(manager.status().state).toBe("running");

    await manager.stop();
    expect(manager.status().state).toBe("stopped");
  });

  it("builds a pipeline with lifecycle stages", () => {
    const pipeline = new RuntimePipeline();
    pipeline.addStage("beforeStart", ["prepare"]);
    pipeline.addStage("start", ["start"]);
    pipeline.addStage("afterStart", ["ready"]);

    const stages = pipeline.getStages();
    expect(stages.map((stage) => stage.name)).toEqual(["beforeStart", "start", "afterStart"]);
  });

  it("executes queued tasks in order", async () => {
    const registry = new RuntimeRegistry();
    const executor = new RuntimeExecutor(registry);
    const calls: string[] = [];

    const first = new MockTask("first", async () => calls.push("first"));
    const second = new MockTask("second", async () => calls.push("second"));

    registry.register(first);
    registry.register(second);

    executor.queue(first);
    executor.queue(second);
    await executor.executeAll();

    expect(calls).toEqual(["first", "second"]);
  });
});
