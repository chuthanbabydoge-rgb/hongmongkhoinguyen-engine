export type SystemStage = "FixedUpdate" | "Update" | "LateUpdate" | "PreRender" | "Render" | "PostRender";

export class SystemStageManager {
  private currentStage: SystemStage = "Update";
  private stages: SystemStage[] = ["FixedUpdate", "Update", "LateUpdate", "PreRender", "Render", "PostRender"];

  getCurrentStage(): SystemStage {
    return this.currentStage;
  }

  setCurrentStage(stage: SystemStage): void {
    this.currentStage = stage;
  }

  getStages(): SystemStage[] {
    return [...this.stages];
  }

  getNextStage(): SystemStage | null {
    const index = this.stages.indexOf(this.currentStage);
    if (index < this.stages.length - 1) {
      return this.stages[index + 1];
    }
    return null;
  }

  getPreviousStage(): SystemStage | null {
    const index = this.stages.indexOf(this.currentStage);
    if (index > 0) {
      return this.stages[index - 1];
    }
    return null;
  }
}
