import { Shader, ShaderStage, ShaderLanguage, CompilationTarget, createShaderId } from "./Shader.js";

export class ShaderBuilder {
  private shader: Shader | null = null;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.shader = null;
  }

  setName(name: string): ShaderBuilder {
    if (this.shader) {
      this.shader.name = name;
    }
    return this;
  }

  setStage(stage: ShaderStage): ShaderBuilder {
    if (this.shader) {
      this.shader.stage = stage;
    }
    return this;
  }

  setLanguage(language: ShaderLanguage): ShaderBuilder {
    if (this.shader) {
      this.shader.language = language;
    }
    return this;
  }

  setSource(source: string): ShaderBuilder {
    if (this.shader) {
      this.shader.source = source;
    }
    return this;
  }

  setEntryPoint(entryPoint: string): ShaderBuilder {
    if (this.shader) {
      this.shader.entryPoint = entryPoint;
    }
    return this;
  }

  setTarget(target: CompilationTarget): ShaderBuilder {
    if (this.shader) {
      this.shader.target = target;
    }
    return this;
  }

  build(name: string, stage: ShaderStage, language: ShaderLanguage): Shader {
    this.shader = {
      id: createShaderId(),
      name,
      stage,
      language,
      source: "",
      entryPoint: "main",
      target: "Vulkan",
      compiled: false,
      validated: false,
      reflected: false
    };
    return this.shader;
  }

  getShader(): Shader | null {
    return this.shader;
  }
}
