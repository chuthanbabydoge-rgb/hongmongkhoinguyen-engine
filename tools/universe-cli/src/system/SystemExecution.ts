import { System } from "./System.js";

export type ExecutionMode = "Sequential" | "Parallel" | "Background";

export class SystemExecutor {
  private systems = new Map<string, System>();
  private executionMode: ExecutionMode = "Sequential";

  setExecutionMode(mode: ExecutionMode): void {
    this.executionMode = mode;
  }

  getExecutionMode(): ExecutionMode {
    return this.executionMode;
  }

  addSystem(system: System): void {
    this.systems.set(system.id, system);
  }

  removeSystem(systemId: string): void {
    this.systems.delete(systemId);
  }

  execute(deltaTime: number): void {
    if (this.executionMode === "Sequential") {
      this.executeSequential(deltaTime);
    } else if (this.executionMode === "Parallel") {
      this.executeParallel(deltaTime);
    } else {
      this.executeBackground(deltaTime);
    }
  }

  private executeSequential(deltaTime: number): void {
    for (const system of this.systems.values()) {
      if (system.enabled) {
        system.update(deltaTime);
      }
    }
  }

  private executeParallel(deltaTime: number): void {
    // Simplified parallel execution
    const promises = Array.from(this.systems.values())
      .filter((s) => s.enabled)
      .map((system) => Promise.resolve(system.update(deltaTime)));
    Promise.all(promises);
  }

  private executeBackground(deltaTime: number): void {
    // Simplified background execution
    for (const system of this.systems.values()) {
      if (system.enabled) {
        setTimeout(() => system.update(deltaTime), 0);
      }
    }
  }
}
