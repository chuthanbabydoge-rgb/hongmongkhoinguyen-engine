import fs from "node:fs/promises";
import path from "node:path";
import { EventEmitter } from "events";
import { RuntimeContextFactory } from "./RuntimeContext.js";
import { RuntimeExecutor } from "./RuntimeExecutor.js";
import { RuntimePipeline } from "./RuntimePipeline.js";
import { RuntimeRegistry } from "./RuntimeRegistry.js";
import { RuntimeTask, RuntimeContext } from "./RuntimeTask.js";
import { Lifecycle, LifecycleStatus } from "../lifecycle/Lifecycle.js";
import { Container } from "../container/Container.js";
import { EventManager } from "../events/EventManager.js";
import { EventTypes } from "../events/EventTypes.js";
import { ConfigurationManager } from "../config/ConfigurationManager.js";

export interface RuntimeStatus {
  state: "stopped" | "running" | "starting" | "stopping" | "initializing" | "loading" | "destroyed";
  workspaceRoot: string;
  activeTasks: string[];
}

export class RuntimeManager extends EventEmitter implements Lifecycle {
  private container?: Container;
  public readonly registry = new RuntimeRegistry();
  public readonly executor = new RuntimeExecutor(this.registry);
  public readonly pipeline = RuntimePipeline.buildPipeline();
  private state: RuntimeStatus["state"] = "stopped";
  private workspaceRoot = process.cwd();

  constructor() {
    super();
    this.registerBuiltInTasks();
  }

  static async create(container?: Container): Promise<RuntimeManager> {
    const manager = new RuntimeManager();
    if (container) {
      manager.container = container;
    }
    const configManager = ConfigurationManager.getInstance();
    configManager.load({ scope: "runtime", root: process.cwd() });
    return manager;
  }

  async initialize(): Promise<void> {
    this.state = "initializing";
  }

  async load(): Promise<void> {
    this.state = "loading";
  }

  async start(workspaceRoot = process.cwd()): Promise<void> {
    this.workspaceRoot = workspaceRoot;
    this.state = "starting";
    const context = await RuntimeContextFactory.create(workspaceRoot);
    this.state = "running";
    await this.executor.executeAll(context);
  }

  async stop(): Promise<void> {
    this.state = "stopping";
    EventManager.getInstance().emit(EventTypes.RuntimeStopped, { workspaceRoot: this.workspaceRoot }, "RuntimeManager");
    this.executor.cancel();
    this.state = "stopped";
  }

  async restart(workspaceRoot = process.cwd()): Promise<void> {
    await this.stop();
    await this.start(workspaceRoot);
  }

  async destroy(): Promise<void> {
    this.state = "destroyed";
  }

  status(): RuntimeStatus {
    return {
      state: this.state,
      workspaceRoot: this.workspaceRoot,
      activeTasks: this.registry.list().map((task) => task.id)
    };
  }

  async run(taskId: string, workspaceRoot = process.cwd()): Promise<void> {
    const context = await RuntimeContextFactory.create(workspaceRoot);
    return this.executor.execute(taskId, context);
  }

  async build(workspaceRoot = process.cwd()): Promise<void> {
    return this.run("build", workspaceRoot);
  }

  async dev(workspaceRoot = process.cwd()): Promise<void> {
    return this.run("dev", workspaceRoot);
  }

  async test(workspaceRoot = process.cwd()): Promise<void> {
    return this.run("test", workspaceRoot);
  }

  async clean(workspaceRoot = process.cwd()): Promise<void> {
    return this.run("clean", workspaceRoot);
  }

  async publish(workspaceRoot = process.cwd()): Promise<void> {
    return this.run("publish", workspaceRoot);
  }

  async watch(workspaceRoot = process.cwd()): Promise<void> {
    return this.run("watch", workspaceRoot);
  }

  register(task: RuntimeTask): void {
    this.registry.register(task);
  }

  listTasks(): string[] {
    return this.registry.list().map((task) => task.id);
  }

  private registerBuiltInTasks(): void {
    this.register(new BuiltInRuntimeTask("build", "Build", "Build the workspace or project", async (context) => {
      const packageJsonPath = path.join(context.workspaceRoot, "package.json");
      try {
        await fs.access(packageJsonPath);
      } catch {
        console.log(`[runtime] No package.json at ${context.workspaceRoot}; skipping build.`);
        return;
      }
      console.log(`[runtime] Building ${context.workspaceRoot}`);
    }));

    this.register(new BuiltInRuntimeTask("run", "Run", "Run the workspace or project", async (context) => {
      console.log(`[runtime] Running ${context.workspaceRoot}`);
    }));

    this.register(new BuiltInRuntimeTask("dev", "Development", "Start the development workflow", async (context) => {
      console.log(`[runtime] Starting dev workflow for ${context.workspaceRoot}`);
    }));

    this.register(new BuiltInRuntimeTask("watch", "Watch", "Watch for changes", async (context) => {
      console.log(`[runtime] Watching ${context.workspaceRoot}`);
    }));

    this.register(new BuiltInRuntimeTask("test", "Test", "Run tests", async (context) => {
      console.log(`[runtime] Running tests for ${context.workspaceRoot}`);
    }));

    this.register(new BuiltInRuntimeTask("clean", "Clean", "Clean build artifacts", async (context) => {
      console.log(`[runtime] Cleaning ${context.workspaceRoot}`);
    }));

    this.register(new BuiltInRuntimeTask("publish", "Publish", "Publish the workspace or project", async (context) => {
      console.log(`[runtime] Publishing ${context.workspaceRoot}`);
    }));
  }
}

class BuiltInRuntimeTask extends RuntimeTask {
  constructor(
    id: string,
    name: string,
    description: string,
    private readonly onExecute: (context: RuntimeContext) => Promise<void>
  ) {
    super({ id, name, description, priority: 100, enabled: true });
  }

  async validate(): Promise<boolean> {
    return true;
  }

  async execute(context: RuntimeContext): Promise<void> {
    await this.onExecute(context);
  }

  async rollback(): Promise<void> {
    return undefined;
  }

  async dispose(): Promise<void> {
    return undefined;
  }
}
