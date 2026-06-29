import { ShaderLibrary } from "../ShaderLibrary.js";
import { Shader, ShaderStage, ShaderLanguage, createShaderId } from "../Shader.js";

describe("ShaderLibrary", () => {
  test("should register shader", () => {
    const library = new ShaderLibrary();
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
    library.register(shader, "default");
    const found = library.find(shader.id);
    expect(found).toBe(shader);
  });

  test("should unregister shader", () => {
    const library = new ShaderLibrary();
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
    library.register(shader);
    library.unregister(shader.id);
    const found = library.find(shader.id);
    expect(found).toBeUndefined();
  });

  test("should find by category", () => {
    const library = new ShaderLibrary();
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
    library.register(shader1, "category1");
    library.register(shader2, "category1");
    const shaders = library.findByCategory("category1");
    expect(shaders.length).toBe(2);
  });

  test("should list categories", () => {
    const library = new ShaderLibrary();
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
    library.register(shader, "default");
    const categories = library.listCategories();
    expect(categories).toContain("default");
  });
});
