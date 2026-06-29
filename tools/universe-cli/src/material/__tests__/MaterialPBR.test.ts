import { createPBRMaterial, generateBatchingKey, Material } from "../Material.js";

describe("Material PBR", () => {
  test("should create PBR material", () => {
    const material = createPBRMaterial("TestPBR", "pbr_shader");
    expect(material.type).toBe("PBR");
    expect(material.pbr).toBeDefined();
    expect(material.pbr?.baseColor).toEqual([1, 1, 1, 1]);
    expect(material.pbr?.metallic).toBe(0);
    expect(material.pbr?.roughness).toBe(0.5);
  });

  test("should create PBR material with custom values", () => {
    const material = createPBRMaterial(
      "TestPBR",
      "pbr_shader",
      [0.5, 0.5, 0.5, 1.0],
      0.8,
      0.3
    );
    expect(material.pbr?.baseColor).toEqual([0.5, 0.5, 0.5, 1.0]);
    expect(material.pbr?.metallic).toBe(0.8);
    expect(material.pbr?.roughness).toBe(0.3);
  });

  test("should generate batching key", () => {
    const material = createPBRMaterial("TestPBR", "pbr_shader");
    const key = generateBatchingKey(material);
    expect(key).toContain("pbr_shader");
    expect(key).toContain("PBR");
    expect(key).toContain("opaque");
  });

  test("should generate different batching keys for different materials", () => {
    const material1 = createPBRMaterial("TestPBR1", "shader1");
    const material2 = createPBRMaterial("TestPBR2", "shader2");
    const key1 = generateBatchingKey(material1);
    const key2 = generateBatchingKey(material2);
    expect(key1).not.toBe(key2);
  });

  test("should mark material as transparent if alpha < 1", () => {
    const material = createPBRMaterial(
      "TestPBR",
      "pbr_shader",
      [1, 1, 1, 0.5]
    );
    expect(material.transparent).toBe(true);
  });
});
