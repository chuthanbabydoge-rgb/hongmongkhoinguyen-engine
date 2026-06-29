import { AssetRegistry } from "../AssetRegistry.js";
import { Asset } from "../Asset.js";

describe("AssetRegistry", () => {
  test("should register and get asset", () => {
    const registry = new AssetRegistry();
    const asset: Asset = {
      uuid: "test-uuid",
      name: "test",
      displayName: "Test",
      version: "1.0.0",
      type: "image",
      tags: [],
      checksum: "abc",
      hash: "def",
      size: 100,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      dependencies: [],
      metadata: {},
      location: { type: "local", path: "/test" }
    };

    registry.register(asset);
    const retrieved = registry.get("test-uuid");
    expect(retrieved).toEqual(asset);
  });

  test("should unregister asset", () => {
    const registry = new AssetRegistry();
    const asset: Asset = {
      uuid: "test-uuid",
      name: "test",
      displayName: "Test",
      version: "1.0.0",
      type: "image",
      tags: [],
      checksum: "abc",
      hash: "def",
      size: 100,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      dependencies: [],
      metadata: {},
      location: { type: "local", path: "/test" }
    };

    registry.register(asset);
    const success = registry.unregister("test-uuid");
    expect(success).toBe(true);
    expect(registry.has("test-uuid")).toBe(false);
  });

  test("should get assets by type", () => {
    const registry = new AssetRegistry();
    const asset1: Asset = {
      uuid: "test-uuid-1",
      name: "test1",
      displayName: "Test1",
      version: "1.0.0",
      type: "image",
      tags: [],
      checksum: "abc",
      hash: "def",
      size: 100,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      dependencies: [],
      metadata: {},
      location: { type: "local", path: "/test" }
    };

    const asset2: Asset = {
      uuid: "test-uuid-2",
      name: "test2",
      displayName: "Test2",
      version: "1.0.0",
      type: "audio",
      tags: [],
      checksum: "abc",
      hash: "def",
      size: 100,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      dependencies: [],
      metadata: {},
      location: { type: "local", path: "/test" }
    };

    registry.register(asset1);
    registry.register(asset2);

    const images = registry.getByType("image");
    expect(images).toHaveLength(1);
    expect(images[0].uuid).toBe("test-uuid-1");
  });
});
