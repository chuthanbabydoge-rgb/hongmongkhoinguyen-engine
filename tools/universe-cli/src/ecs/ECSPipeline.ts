import { ECSScheduler } from "./ECSScheduler.js";

export class ECSPipeline {
  private scheduler: ECSScheduler;

  constructor() {
    this.scheduler = new ECSScheduler();
  }

  addSystem(system: unknown): void {
    this.scheduler.addSystem(system);
  }

  removeSystem(systemId: string): void {
    this.scheduler.removeSystem(systemId);
  }

  execute(deltaTime: number): void {
    this.scheduler.update(deltaTime);
  }

  getScheduler(): ECSScheduler {
    return this.scheduler;
  }
}
