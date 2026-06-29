import { AssetDependencyResolver } from "../AssetDependency.js";

describe("AssetDependencyResolver", () => {
  test("should add and resolve dependencies", () => {
    const resolver = new AssetDependencyResolver();
    resolver.addDependency("asset-1", "asset-2");
    resolver.addDependency("asset-2", "asset-3");
    const deps = resolver.resolve("asset-1");
    expect(deps).toContain("asset-2");
    expect(deps).toContain("asset-3");
  });

  test("should detect circular dependencies", () => {
    const resolver = new AssetDependencyResolver();
    resolver.addDependency("asset-1", "asset-2");
    resolver.addDependency("asset-2", "asset-3");
    resolver.addDependency("asset-3", "asset-1");
    const circular = resolver.detectCircular("asset-1");
    expect(circular.length).toBeGreaterThan(0);
  });
});
