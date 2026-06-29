import { FrameworkDependencyResolver } from "../FrameworkDependency.js";

describe("FrameworkDependencyResolver", () => {
  test("should add and resolve dependencies", () => {
    const resolver = new FrameworkDependencyResolver();
    resolver.addDependency("framework-1", "framework-2");
    resolver.addDependency("framework-2", "framework-3");
    const deps = resolver.resolve("framework-1");
    expect(deps).toContain("framework-2");
    expect(deps).toContain("framework-3");
  });

  test("should detect circular dependencies", () => {
    const resolver = new FrameworkDependencyResolver();
    resolver.addDependency("framework-1", "framework-2");
    resolver.addDependency("framework-2", "framework-3");
    resolver.addDependency("framework-3", "framework-1");
    const circular = resolver.detectCircular("framework-1");
    expect(circular.length).toBeGreaterThan(0);
  });

  test("should detect missing dependencies", () => {
    const resolver = new FrameworkDependencyResolver();
    resolver.addDependency("framework-1", "framework-2");
    const available = new Set(["framework-1"]);
    const missing = resolver.detectMissing("framework-1", available);
    expect(missing).toContain("framework-1 depends on missing framework-2");
  });
});
