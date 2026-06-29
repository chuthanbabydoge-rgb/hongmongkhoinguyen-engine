import { AssetImporterRegistry } from "../AssetImporter.js";

describe("AssetImporterRegistry", () => {
  test("should register importer", () => {
    const registry = new AssetImporterRegistry();
    const importer = {
      format: "png" as any,
      import: async () => ({ success: true })
    };
    registry.register(importer);
    expect(registry.has("png" as any)).toBe(true);
  });

  test("should get importer", () => {
    const registry = new AssetImporterRegistry();
    const importer = {
      format: "png" as any,
      import: async () => ({ success: true })
    };
    registry.register(importer);
    const retrieved = registry.get("png" as any);
    expect(retrieved).toBe(importer);
  });

  test("should unregister importer", () => {
    const registry = new AssetImporterRegistry();
    const importer = {
      format: "png" as any,
      import: async () => ({ success: true })
    };
    registry.register(importer);
    const success = registry.unregister("png" as any);
    expect(success).toBe(true);
    expect(registry.has("png" as any)).toBe(false);
  });
});
