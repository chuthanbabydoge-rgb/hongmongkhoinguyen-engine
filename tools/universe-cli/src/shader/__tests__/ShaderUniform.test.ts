import { ShaderUniformManager, UniformType } from "../ShaderUniform.js";

describe("ShaderUniformManager", () => {
  test("should add uniform", () => {
    const manager = new ShaderUniformManager();
    manager.addUniform({
      name: "testUniform",
      type: "float" as UniformType,
      location: 0,
      size: 4,
      arraySize: 1,
      value: 1.0
    });
    const uniform = manager.getUniform("testUniform");
    expect(uniform).toBeDefined();
  });

  test("should set uniform", () => {
    const manager = new ShaderUniformManager();
    manager.addUniform({
      name: "testUniform",
      type: "float" as UniformType,
      location: 0,
      size: 4,
      arraySize: 1,
      value: 1.0
    });
    manager.setUniform("testUniform", 2.0);
    const uniform = manager.getUniform("testUniform");
    expect(uniform?.value).toBe(2.0);
  });

  test("should list uniforms", () => {
    const manager = new ShaderUniformManager();
    manager.addUniform({
      name: "testUniform1",
      type: "float" as UniformType,
      location: 0,
      size: 4,
      arraySize: 1,
      value: 1.0
    });
    manager.addUniform({
      name: "testUniform2",
      type: "vec3" as UniformType,
      location: 1,
      size: 12,
      arraySize: 1,
      value: [1, 1, 1]
    });
    const uniforms = manager.listUniforms();
    expect(uniforms.length).toBe(2);
  });

  test("should clear uniforms", () => {
    const manager = new ShaderUniformManager();
    manager.addUniform({
      name: "testUniform",
      type: "float" as UniformType,
      location: 0,
      size: 4,
      arraySize: 1,
      value: 1.0
    });
    manager.clear();
    const uniforms = manager.listUniforms();
    expect(uniforms.length).toBe(0);
  });
});
