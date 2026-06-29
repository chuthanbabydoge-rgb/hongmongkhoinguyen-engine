import { System } from "./System.js";
import { SystemScheduler } from "./SystemScheduler.js";
import { SystemStage } from "./SystemStage.js";

export class SystemPipeline {
  private scheduler: SystemScheduler;

  constructor() {
    this.scheduler = new SystemScheduler();
  }

  addSystem(stage: SystemStage, system: System): void {
    this.scheduler.addSystem(stage, system);
  }

  removeSystem(stage: SystemStage, systemId: string): void {
    this.scheduler.removeSystem(stage, systemId);
  }

  execute(deltaTime: number): void {
    this.scheduler.executeStage("FixedUpdate", deltaTime);
    this.scheduler.executeStage("Update", deltaTime);
    this.scheduler.executeStage("LateUpdate", deltaTime);
    this.scheduler.executeStage("PreRender", deltaTime);
    this.scheduler.executeStage("Render", deltaTime);
    this.scheduler.executeStage("PostRender", deltaTime);
  }

  executeStage(stage: SystemStage, deltaTime: number): void {
    this.scheduler.executeStage(stage, deltaTime);
  }

  getScheduler(): SystemScheduler {
    return this.scheduler;
  }
}
