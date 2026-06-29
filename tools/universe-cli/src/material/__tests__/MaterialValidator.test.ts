import { MaterialValidator } from "../MaterialValidator.js";
import { Material, createMaterialId, MaterialType } from "../Material.js";

describe("MaterialValidator", () => {
  test("should validate valid material", () => {
    const validator = new MaterialValidator();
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
    const result = validator.validate(material);
    expect(result.valid).toBe(true);
  });

  test("should validate invalid material", () => {
    const validator = new MaterialValidator();
    const material = {} as Material;
    const result = validator.validate(material);
    expect(result.valid).toBe(false);
  });

  test("should validate parameters", () => {
    const validator = new MaterialValidator();
    const result = validator.validateParameters({ baseColor: [1, 1, 1, 1] });
    expect(result.valid).toBe(true);
  });
});
