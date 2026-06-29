import { ShaderVariantManager } from "../ShaderVariant.js";

describe("ShaderVariantManager", () => {
  test("should create variant", () => {
    const manager = new ShaderVariantManager();
    const variant = manager.create("shader1", ["KEYWORD1"], { "MACRO1": "1" });
    expect(variant).toBeDefined();
    expect(variant.shaderId).toBe("shader1");
  });

  test("should compile variant", () => {
    const manager = new ShaderVariantManager();
    const variant = manager.create("shader1", ["KEYWORD1"], {});
    const compiled = manager.compile(variant.id);
    expect(compiled).toBe(true);
  });

  test("should strip variant", () => {
    const manager = new ShaderVariantManager();
    const variant = manager.create("shader1", [], {});
    const stripped = manager.strip(variant.id);
    expect(stripped).toBe(true);
  });

  test("should load variant", () => {
    const manager = new ShaderVariantManager();
    const variant = manager.create("shader1", [], {});
    const loaded = manager.load(variant.id);
    expect(loaded).toBe(variant);
  });

  test("should list variants", () => {
    const manager = new ShaderVariantManager();
    manager.create("shader1", ["KEYWORD1"], {});
    manager.create("shader1", ["KEYWORD2"], {});
    const variants = manager.listVariants("shader1");
    expect(variants.length).toBe(2);
  });
});
