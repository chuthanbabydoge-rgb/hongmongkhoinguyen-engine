import { Shader, ShaderStage } from "./Shader.js";

export class ShaderProgram {
  private shaders = new Map<ShaderStage, Shader>();

  addShader(stage: ShaderStage, shader: Shader): void {
    this.shaders.set(stage, shader);
  }

  getShader(stage: ShaderStage): Shader | undefined {
    return this.shaders.get(stage);
  }

  listShaders(): Shader[] {
    return Array.from(this.shaders.values());
  }

  hasStage(stage: ShaderStage): boolean {
    return this.shaders.has(stage);
  }

  isComplete(): boolean {
    return this.shaders.size > 0;
  }

  clear(): void {
    this.shaders.clear();
  }
}
