import { AssetDependencyGraph } from "../AssetDependency.js";

describe("AssetDependencyGraph", () => {
  test("should add dependency", () => {
    const graph = new AssetDependencyGraph();
    graph.addDependency("asset-1", "asset-2");
    const deps = graph.getDependencies("asset-1");
    expect(deps).toContain("asset-2");
  });

  test("should detect circular dependencies", () => {
    const graph = new AssetDependencyGraph();
    graph.addDependency("asset-1", "asset-2");
    graph.addDependency("asset-2", "asset-3");
    graph.addDependency("asset-3", "asset-1");
    const circular = graph.detectCircular();
    expect(circular.length).toBeGreaterThan(0);
  });

  test("should detect missing dependencies", () => {
    const graph = new AssetDependencyGraph();
    graph.addDependency("asset-1", "asset-2");
    const available = new Set(["asset-1"]);
    const missing = graph.detectMissing(available);
    expect(missing).toContain("asset-1 depends on missing asset-2");
  });
});
