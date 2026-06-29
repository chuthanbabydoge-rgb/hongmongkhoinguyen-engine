import { ShaderValidator } from "../ShaderValidator.js";
import { Shader, ShaderStage, ShaderLanguage, createShaderId } from "../Shader.js";

describe("ShaderValidator", () => {
  test("should validate valid shader", () => {
    const validator = new ShaderValidator();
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
    const result = validator.validate(shader);
    expect(result.valid).toBe(true);
  });

  test("should validate invalid shader", () => {
    const validator = new ShaderValidator();
    const shader = {} as Shader;
    const result = validator.validate(shader);
    expect(result.valid).toBe(false);
  });

  test("should validate source", () => {
    const validator = new ShaderValidator();
    const result = validator.validateSource("void main() {}", "GLSL");
    expect(result.valid).toBe(true);
  });

  test("should validate empty source", () => {
    const validator = new ShaderValidator();
    const result = validator.validateSource("", "GLSL");
    expect(result.valid).toBe(false);
  });
});
