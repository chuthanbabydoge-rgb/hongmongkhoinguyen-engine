import { AssetImporterManager } from "../AssetImporter.js";

describe("AssetImporterManager", () => {
  test("should create importer manager", () => {
    const importer = new AssetImporterManager();
    expect(importer).toBeDefined();
  });

  test("should list importers", () => {
    const importer = new AssetImporterManager();
    const importers = importer.getImporters();
    expect(Array.isArray(importers)).toBe(true);
  });
});
