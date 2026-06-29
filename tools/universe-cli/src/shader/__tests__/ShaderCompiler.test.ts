import { ShaderCompiler } from "../ShaderCompiler.js";
import { Shader, ShaderStage, ShaderLanguage, createShaderId } from "../Shader.js";

describe("ShaderCompiler", () => {
  test("should compile shader", async () => {
    const compiler = new ShaderCompiler();
    const shader: Shader = {
      id: createShaderId(),
      name: "TestShader",
      stage: "Vertex" as ShaderStage,
      language: "GLSL" as ShaderLanguage,
      source: "void main() {}",
      entryPoint: "main",
      target: "Vulkan",
      compiled: false,
      validated: false,
      reflected: false
    };
    const compiled = await compiler.compile(shader, "Vulkan");
    expect(compiled).toBe(true);
  });

  test("should compile to binary", async () => {
    const compiler = new ShaderCompiler();
    const shader: Shader = {
      id: createShaderId(),
      name: "TestShader",
      stage: "Vertex" as ShaderStage,
      language: "GLSL" as ShaderLanguage,
      source: "void main() {}",
      entryPoint: "main",
      target: "Vulkan",
      compiled: false,
      validated: false,
      reflected: false
    };
    const result = await compiler.compileToBinary(shader, "Vulkan");
    expect(result.success).toBe(true);
  });

  test("should compile multiple", async () => {
    const compiler = new ShaderCompiler();
    const shader1: Shader = {
      id: createShaderId(),
      name: "TestShader1",
      stage: "Vertex" as ShaderStage,
      language: "GLSL" as ShaderLanguage,
      source: "void main() {}",
      entryPoint: "main",
      target: "Vulkan",
      compiled: false,
      validated: false,
      reflected: false
    };
    const shader2: Shader = {
      id: createShaderId(),
      name: "TestShader2",
      stage: "Fragment" as ShaderStage,
      language: "GLSL" as ShaderLanguage,
      source: "void main() {}",
      entryPoint: "main",
      target: "Vulkan",
      compiled: false,
      validated: false,
      reflected: false
    };
    const compiled = await compiler.compileMultiple([shader1, shader2], "Vulkan");
    expect(compiled).toBe(true);
  });
});
