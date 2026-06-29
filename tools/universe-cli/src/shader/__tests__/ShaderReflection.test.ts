import { ShaderReflection } from "../ShaderReflection.js";
import { Shader, ShaderStage, ShaderLanguage, createShaderId } from "../Shader.js";

describe("ShaderReflection", () => {
  test("should reflect shader", () => {
    const reflection = new ShaderReflection();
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
    const reflected = reflection.reflect(shader);
    expect(reflected).toBe(true);
  });

  test("should get reflection data", () => {
    const reflection = new ShaderReflection();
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
    reflection.reflect(shader);
    const data = reflection.getReflection(shader.id);
    expect(data).toBeDefined();
  });

  test("should get input attributes", () => {
    const reflection = new ShaderReflection();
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
    reflection.reflect(shader);
    const attributes = reflection.getInputAttributes(shader.id);
    expect(Array.isArray(attributes)).toBe(true);
  });

  test("should get uniforms", () => {
    const reflection = new ShaderReflection();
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
    reflection.reflect(shader);
    const uniforms = reflection.getUniforms(shader.id);
    expect(Array.isArray(uniforms)).toBe(true);
  });

  test("should get bindings", () => {
    const reflection = new ShaderReflection();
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
    reflection.reflect(shader);
    const bindings = reflection.getBindings(shader.id);
    expect(Array.isArray(bindings)).toBe(true);
  });
});
