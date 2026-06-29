import { MaterialManager } from "../MaterialManager.js";

describe("MaterialManager", () => {
  beforeEach(() => {
    MaterialManager.reset();
  });

  test("should create material", () => {
    const manager = MaterialManager.getInstance();
    const material = manager.create("TestMaterial", "PBR");
    expect(material).toBeDefined();
    expect(material?.name).toBe("TestMaterial");
  });

  test("should clone material", () => {
    const manager = MaterialManager.getInstance();
    const material = manager.create("TestMaterial", "PBR");
    if (material) {
      const cloned = manager.clone(material.id);
      expect(cloned).toBeDefined();
      expect(cloned?.id).not.toBe(material.id);
    }
  });

  test("should destroy material", () => {
    const manager = MaterialManager.getInstance();
    const material = manager.create("TestMaterial", "PBR");
    if (material) {
      const destroyed = manager.destroy(material.id);
      expect(destroyed).toBe(true);
    }
  });

  test("should list materials", () => {
    const manager = MaterialManager.getInstance();
    manager.create("TestMaterial1", "PBR");
    manager.create("TestMaterial2", "Unlit");
    const materials = manager.list();
    expect(materials.length).toBe(2);
  });

  test("should find material", () => {
    const manager = MaterialManager.getInstance();
    const material = manager.create("TestMaterial", "PBR");
    if (material) {
      const found = manager.find(material.id);
      expect(found).toBe(material);
    }
  });

  test("should validate material", () => {
    const manager = MaterialManager.getInstance();
    const material = manager.create("TestMaterial", "PBR");
    if (material) {
      const valid = manager.validate(material.id);
      expect(valid).toBe(true);
    }
  });
});
