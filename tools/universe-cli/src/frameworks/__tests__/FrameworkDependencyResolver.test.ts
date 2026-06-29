import { FrameworkDependencyResolver } from "../FrameworkDependencyResolver.js";
import { FrameworkRegistry } from "../FrameworkRegistry.js";
import { ModuleRegistry } from "../../modules/ModuleRegistry.js";
import { BaseFramework } from "../BaseFramework.js";
import { Module } from "../../modules/Module.js";

class TestFramework extends BaseFramework {
  id = "test-framework";
  name = "Test Framework";
  description = "Test";
  version = "1.0.0";
  author = "Test";
  category = "test";
  tags = [];
  modules = ["module1", "module2"];
  dependencies = [];
}

class DependentFramework extends BaseFramework {
  id = "dependent-framework";
  name = "Dependent Framework";
  description = "Test";
  version = "1.0.0";
  author = "Test";
  category = "test";
  tags = [];
  modules = ["module3"];
  dependencies = ["test-framework"];
}

class TestModule implements Module {
  id = "module1";
  name = "Module 1";
  description = "Test";
  version = "1.0.0";
  author = "Test";
  category = "test";
  tags = [];
  dependencies = [];
  install(): void {}
  uninstall(): void {}
  validate(): boolean { return true; }
  postInstall(): void {}
}

class DependentModule implements Module {
  id = "module2";
  name = "Module 2";
  description = "Test";
  version = "1.0.0";
  author = "Test";
  category = "test";
  tags = [];
  dependencies = ["module1"];
  install(): void {}
  uninstall(): void {}
  validate(): boolean { return true; }
  postInstall(): void {}
}

describe("FrameworkDependencyResolver", () => {
  let resolver: FrameworkDependencyResolver;
  let frameworkRegistry: FrameworkRegistry;
  let moduleRegistry: ModuleRegistry;

  beforeEach(() => {
    frameworkRegistry = new FrameworkRegistry();
    moduleRegistry = new ModuleRegistry();
    resolver = new FrameworkDependencyResolver(frameworkRegistry, moduleRegistry);

    frameworkRegistry.register(new TestFramework());
    frameworkRegistry.register(new DependentFramework());
    moduleRegistry.register(new TestModule());
    moduleRegistry.register(new DependentModule());
  });

  test("should resolve framework dependencies", () => {
    const deps = resolver.resolve("test-framework");
    expect(deps).toContain("test-framework");
    expect(deps).toContain("module1");
    expect(deps).toContain("module2");
  });

  test("should resolve dependent framework", () => {
    const deps = resolver.resolve("dependent-framework");
    expect(deps).toContain("dependent-framework");
    expect(deps).toContain("test-framework");
    expect(deps).toContain("module3");
  });

  test("should resolve all dependencies for multiple frameworks", () => {
    const deps = resolver.resolveAll(["test-framework", "dependent-framework"]);
    expect(deps).toContain("test-framework");
    expect(deps).toContain("dependent-framework");
    expect(deps).toContain("module1");
    expect(deps).toContain("module2");
    expect(deps).toContain("module3");
  });

  test("should build dependency graph", () => {
    const graph = resolver.buildDependencyGraph("test-framework");
    expect(graph.length).toBeGreaterThan(0);
    const frameworkNode = graph.find((n) => n.id === "test-framework");
    expect(frameworkNode).toBeDefined();
    expect(frameworkNode?.type).toBe("framework");
  });

  test("should validate dependencies", () => {
    const result = resolver.validateDependencies("test-framework");
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("should detect missing framework dependency", () => {
    const invalidFramework = new DependentFramework();
    invalidFramework.dependencies = ["nonexistent-framework"];
    frameworkRegistry.register(invalidFramework);
    
    const result = resolver.validateDependencies("dependent-framework");
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test("should throw error for nonexistent framework", () => {
    expect(() => resolver.resolve("nonexistent")).toThrow("Framework not found");
  });

  test("should detect dependency cycle", () => {
    const cyclicFramework = new TestFramework();
    cyclicFramework.id = "cyclic";
    cyclicFramework.dependencies = ["cyclic"];
    frameworkRegistry.register(cyclicFramework);

    expect(() => resolver.resolve("cyclic")).toThrow("Dependency cycle");
  });
});
