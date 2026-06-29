import { PackageDependencyResolver } from "../PackageDependency.js";

describe("PackageDependencyResolver", () => {
  test("should detect circular dependencies", () => {
    const resolver = new PackageDependencyResolver();
    const dependencies = {
      "package-a": { "package-b": "1.0.0" },
      "package-b": { "package-c": "1.0.0" },
      "package-c": { "package-a": "1.0.0" }
    };
    const circular = resolver.detectCircularDependencies(dependencies);
    expect(circular.length).toBeGreaterThan(0);
  });

  test("should validate dependencies", () => {
    const resolver = new PackageDependencyResolver();
    const installed = new Map([["package-a", "1.0.0"]]);
    const dependencies = { "package-a": "1.0.0", "package-b": "1.0.0" };
    const result = resolver.validateDependencies(dependencies, installed);
    expect(result.valid).toBe(false);
    expect(result.missing).toContain("package-b");
  });

  test("should resolve dependencies", () => {
    const resolver = new PackageDependencyResolver();
    const installed = new Map([["dep-a", "1.0.0"]]);
    const dependencies = { "dep-a": "1.0.0" };
    const tree = resolver.resolveDependencies("main", "1.0.0", dependencies, installed);
    expect(tree.name).toBe("main");
    expect(tree.dependencies).toHaveLength(1);
  });
});
