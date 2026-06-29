import { AssetBundleManager } from "../AssetBundle.js";

describe("AssetBundleManager", () => {
  test("should create bundle", () => {
    const bundleManager = new AssetBundleManager();
    const bundle = bundleManager.create("test-bundle", ["asset-1", "asset-2"]);
    expect(bundle.name).toBe("test-bundle");
    expect(bundle.assets).toEqual(["asset-1", "asset-2"]);
  });

  test("should list bundles", () => {
    const bundleManager = new AssetBundleManager();
    bundleManager.create("test-bundle", ["asset-1"]);
    const bundles = bundleManager.list();
    expect(bundles.length).toBeGreaterThan(0);
  });

  test("should remove bundle", () => {
    const bundleManager = new AssetBundleManager();
    bundleManager.create("test-bundle", ["asset-1"]);
    bundleManager.remove("test-bundle");
    const bundle = bundleManager.get("test-bundle");
    expect(bundle).toBeUndefined();
  });
});
