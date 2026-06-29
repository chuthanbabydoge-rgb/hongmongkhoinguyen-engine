import { MaterialLibrary } from "../MaterialLibrary.js";
import { Material, createMaterialId, MaterialType } from "../Material.js";

describe("MaterialLibrary", () => {
  test("should add material", () => {
    const library = new MaterialLibrary();
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: {},
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    library.addMaterial(material, "default");
    const found = library.getMaterial(material.id);
    expect(found).toBe(material);
  });

  test("should remove material", () => {
    const library = new MaterialLibrary();
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: {},
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    library.addMaterial(material);
    library.removeMaterial(material.id);
    const found = library.getMaterial(material.id);
    expect(found).toBeUndefined();
  });

  test("should get materials by category", () => {
    const library = new MaterialLibrary();
    const material1: Material = {
      id: createMaterialId(),
      name: "TestMaterial1",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: {},
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    const material2: Material = {
      id: createMaterialId(),
      name: "TestMaterial2",
      type: "Unlit" as MaterialType,
      shader: "Unlit",
      parameters: {},
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    library.addMaterial(material1, "category1");
    library.addMaterial(material2, "category1");
    const materials = library.getMaterialsByCategory("category1");
    expect(materials.length).toBe(2);
  });

  test("should list categories", () => {
    const library = new MaterialLibrary();
    const material: Material = {
      id: createMaterialId(),
      name: "TestMaterial",
      type: "PBR" as MaterialType,
      shader: "StandardPBR",
      parameters: {},
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: false
    };
    library.addMaterial(material, "default");
    const categories = library.listCategories();
    expect(categories).toContain("default");
  });
});
