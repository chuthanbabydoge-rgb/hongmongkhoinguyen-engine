export type RenderStageType =
  | "Prepare"
  | "Cull"
  | "Shadow"
  | "Geometry"
  | "Lighting"
  | "Transparency"
  | "PostProcess"
  | "UI"
  | "Present";

export interface RenderStage {
  id: string;
  type: RenderStageType;
  priority: number;
  execute(): void;
}

export class RenderStageManager {
  private stages = new Map<RenderStageType, RenderStage>();

  addStage(stage: RenderStage): void {
    this.stages.set(stage.type, stage);
  }

  removeStage(type: RenderStageType): boolean {
    return this.stages.delete(type);
  }

  getStage(type: RenderStageType): RenderStage | undefined {
    return this.stages.get(type);
  }

  executeAll(): void {
    const sorted = this.getSortedStages();
    for (const stage of sorted) {
      stage.execute();
    }
  }

  private getSortedStages(): RenderStage[] {
    const priorityOrder: RenderStageType[] = [
      "Prepare",
      "Cull",
      "Shadow",
      "Geometry",
      "Lighting",
      "Transparency",
      "PostProcess",
      "UI",
      "Present"
    ];
    const stages = Array.from(this.stages.values());
    return stages.sort((a, b) => {
      const aIndex = priorityOrder.indexOf(a.type);
      const bIndex = priorityOrder.indexOf(b.type);
      if (aIndex !== bIndex) return aIndex - bIndex;
      return b.priority - a.priority;
    });
  }

  listStages(): RenderStage[] {
    return Array.from(this.stages.values());
  }
}
