import { ShaderStage } from "./Shader.js";

export class ShaderStageManager {
  private stages = new Map<string, ShaderStage>();

  addStage(id: string, stage: ShaderStage): void {
    this.stages.set(id, stage);
  }

  getStage(id: string): ShaderStage | undefined {
    return this.stages.get(id);
  }

  listStages(): ShaderStage[] {
    return Array.from(this.stages.values());
  }

  clear(): void {
    this.stages.clear();
  }
}
