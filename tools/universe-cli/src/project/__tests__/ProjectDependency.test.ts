import { ProjectDependencyResolver } from "../ProjectDependency.js";

describe("ProjectDependencyResolver", () => {
  test("should add and resolve dependencies", () => {
    const resolver = new ProjectDependencyResolver();
    resolver.addDependency("project-1", "project-2");
    resolver.addDependency("project-2", "project-3");
    const deps = resolver.resolve("project-1");
    expect(deps).toContain("project-2");
    expect(deps).toContain("project-3");
  });

  test("should detect circular dependencies", () => {
    const resolver = new ProjectDependencyResolver();
    resolver.addDependency("project-1", "project-2");
    resolver.addDependency("project-2", "project-3");
    resolver.addDependency("project-3", "project-1");
    const circular = resolver.detectCircular("project-1");
    expect(circular.length).toBeGreaterThan(0);
  });

  test("should detect missing dependencies", () => {
    const resolver = new ProjectDependencyResolver();
    resolver.addDependency("project-1", "project-2");
    const available = new Set(["project-1"]);
    const missing = resolver.detectMissing("project-1", available);
    expect(missing).toContain("project-1 depends on missing project-2");
  });
});
