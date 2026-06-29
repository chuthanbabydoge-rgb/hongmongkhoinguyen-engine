import { AssetBundle } from "../AssetBundle.js";

describe("AssetBundle", () => {
  test("should create bundle", () => {
    const bundle = new AssetBundle("test-bundle", "1.0.0");
    const manifest = bundle.getManifest();
    expect(manifest.name).toBe("test-bundle");
    expect(manifest.version).toBe("1.0.0");
  });

  test("should add asset", () => {
    const bundle = new AssetBundle("test-bundle", "1.0.0");
    bundle.addAsset("uuid-1", Buffer.from("test data"));
    const data = bundle.getAsset("uuid-1");
    expect(data).toEqual(Buffer.from("test data"));
  });

  test("should remove asset", () => {
    const bundle = new AssetBundle("test-bundle", "1.0.0");
    bundle.addAsset("uuid-1", Buffer.from("test data"));
    bundle.removeAsset("uuid-1");
    const data = bundle.getAsset("uuid-1");
    expect(data).toBeUndefined();
  });
});
