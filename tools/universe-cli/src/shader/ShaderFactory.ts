import { Shader, ShaderStage, ShaderLanguage, CompilationTarget, createShaderId } from "./Shader.js";

export class ShaderFactory {
  create(name: string, stage: ShaderStage, language: ShaderLanguage): Shader {
    return {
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
  }

  clone(shader: Shader): Shader {
    return {
      ...shader,
      id: createShaderId()
    };
  }

  destroy(shader: Shader): void {
    // Cleanup if needed
  }
}
