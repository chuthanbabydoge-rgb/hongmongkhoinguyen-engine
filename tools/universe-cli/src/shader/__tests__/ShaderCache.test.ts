import { ShaderCache } from "../ShaderCache.js";
import { Shader, ShaderStage, ShaderLanguage, createShaderId } from "../Shader.js";

describe("ShaderCache", () => {
  test("should add to cache", () => {
    const cache = new ShaderCache();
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
    cache.add(shader);
    const entry = cache.get(shader.id);
    expect(entry).toBeDefined();
  });

  test("should get from cache", () => {
    const cache = new ShaderCache();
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
    cache.add(shader);
    const entry = cache.get(shader.id);
    expect(entry?.shader).toBe(shader);
  });

  test("should remove from cache", () => {
    const cache = new ShaderCache();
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
    cache.add(shader);
    const removed = cache.remove(shader.id);
    expect(removed).toBe(true);
  });

  test("should get statistics", () => {
    const cache = new ShaderCache();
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
    cache.add(shader);
    const stats = cache.getStatistics();
    expect(stats.count).toBe(1);
  });

  test("should clear cache", () => {
    const cache = new ShaderCache();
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
    cache.add(shader);
    cache.clear();
    const stats = cache.getStatistics();
    expect(stats.count).toBe(0);
  });
});
