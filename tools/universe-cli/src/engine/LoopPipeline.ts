import { LoopState } from "./EngineLoop.js";

export class LoopPipeline {
  private stages = new Map<LoopState, () => void>();
  private currentStage: LoopState = "Initialize";

  addStage(stage: LoopState, handler: () => void): void {
    this.stages.set(stage, handler);
  }

  removeStage(stage: LoopState): void {
    this.stages.delete(stage);
  }

  execute(stage: LoopState): void {
    this.currentStage = stage;
    const handler = this.stages.get(stage);
    if (handler) {
      handler();
    }
  }

  executeAll(): void {
    const stages: LoopState[] = [
      "Initialize",
      "Load",
      "Start",
      "Input",
      "FixedUpdate",
      "Update",
      "LateUpdate",
      "PreRender",
      "Render",
      "PostRender",
      "Present"
    ];

    for (const stage of stages) {
      this.execute(stage);
    }
  }

  getCurrentStage(): LoopState {
    return this.currentStage;
  }

  clear(): void {
    this.stages.clear();
  }
}
