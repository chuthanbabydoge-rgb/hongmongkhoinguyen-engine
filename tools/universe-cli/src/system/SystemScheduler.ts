import { System } from "./System.js";

export class SystemScheduler {
  private stages = new Map<string, System[]>();

  constructor() {
    this.stages.set("FixedUpdate", []);
    this.stages.set("Update", []);
    this.stages.set("LateUpdate", []);
    this.stages.set("PreRender", []);
    this.stages.set("Render", []);
    this.stages.set("PostRender", []);
  }

  addSystem(stage: string, system: System): void {
    const systems = this.stages.get(stage) ?? [];
    systems.push(system);
    this.stages.set(stage, systems);
  }

  removeSystem(stage: string, systemId: string): void {
    const systems = this.stages.get(stage);
    if (systems) {
      const index = systems.findIndex((s) => s.id === systemId);
      if (index !== -1) {
        systems.splice(index, 1);
      }
    }
  }

  getSystems(stage: string): System[] {
    return this.stages.get(stage) ?? [];
  }

  executeStage(stage: string, deltaTime: number): void {
    const systems = this.stages.get(stage) ?? [];
    for (const system of systems) {
      if (system.enabled) {
        system.update(deltaTime);
      }
    }
  }

  clear(): void {
    for (const stage of this.stages.keys()) {
      this.stages.set(stage, []);
    }
  }
}
