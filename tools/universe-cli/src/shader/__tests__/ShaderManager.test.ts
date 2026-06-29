import { ShaderManager } from "../ShaderManager.js";

describe("ShaderManager", () => {
  beforeEach(() => {
    ShaderManager.reset();
  });

  test("should create shader", () => {
    const manager = ShaderManager.getInstance();
    const shader = manager.create("TestShader", "Vertex", "GLSL");
    expect(shader).toBeDefined();
    expect(shader?.name).toBe("TestShader");
  });

  test("should compile shader", async () => {
    const manager = ShaderManager.getInstance();
    const shader = manager.create("TestShader", "Vertex", "GLSL");
    if (shader) {
      const compiled = await manager.compile(shader.id, "Vulkan");
      expect(compiled).toBe(true);
    }
  });

  test("should validate shader", () => {
    const manager = ShaderManager.getInstance();
    const shader = manager.create("TestShader", "Vertex", "GLSL");
    if (shader) {
      const valid = manager.validate(shader.id);
      expect(valid).toBe(true);
    }
  });

  test("should reflect shader", () => {
    const manager = ShaderManager.getInstance();
    const shader = manager.create("TestShader", "Vertex", "GLSL");
    if (shader) {
      const reflected = manager.reflect(shader.id);
      expect(reflected).toBe(true);
    }
  });

  test("should cache shader", () => {
    const manager = ShaderManager.getInstance();
    const shader = manager.create("TestShader", "Vertex", "GLSL");
    if (shader) {
      const cached = manager.cache(shader.id);
      expect(cached).toBe(true);
    }
  });

  test("should list shaders", () => {
    const manager = ShaderManager.getInstance();
    manager.create("TestShader1", "Vertex", "GLSL");
    manager.create("TestShader2", "Fragment", "GLSL");
    const shaders = manager.list();
    expect(shaders.length).toBe(2);
  });
});
