import { MaterialInstance } from "../MaterialInstance.js";
import { Material, createMaterialId, MaterialType } from "../Material.js";

describe("MaterialInstance", () => {
  test("should create instance", () => {
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: { baseColor: [1, 1, 1, 1] },
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    const instance = new MaterialInstance(material);
    expect(instance.getBaseMaterial()).toBe(material);
  });

  test("should set override", () => {
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: { baseColor: [1, 1, 1, 1] },
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    const instance = new MaterialInstance(material);
    instance.setOverride("baseColor", [0, 0, 0, 1]);
    const value = instance.getParameter("baseColor");
    expect(value).toEqual([0, 0, 0, 1]);
  });

  test("should get base parameter", () => {
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: { baseColor: [1, 1, 1, 1] },
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    const instance = new MaterialInstance(material);
    const value = instance.getParameter("baseColor");
    expect(value).toEqual([1, 1, 1, 1]);
  });

  test("should clear overrides", () => {
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: { baseColor: [1, 1, 1, 1] },
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    const instance = new MaterialInstance(material);
    instance.setOverride("baseColor", [0, 0, 0, 1]);
    instance.clearOverrides();
    expect(instance.hasOverrides()).toBe(false);
  });
});
