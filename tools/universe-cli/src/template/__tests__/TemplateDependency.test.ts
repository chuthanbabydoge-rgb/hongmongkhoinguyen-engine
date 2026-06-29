import { TemplateDependencyResolver } from "../TemplateDependency.js";

describe("TemplateDependencyResolver", () => {
  test("should add and resolve dependencies", () => {
    const resolver = new TemplateDependencyResolver();
    resolver.addDependency("template-1", "template-2");
    resolver.addDependency("template-2", "template-3");
    const deps = resolver.resolve("template-1");
    expect(deps).toContain("template-2");
    expect(deps).toContain("template-3");
  });

  test("should detect circular dependencies", () => {
    const resolver = new TemplateDependencyResolver();
    resolver.addDependency("template-1", "template-2");
    resolver.addDependency("template-2", "template-3");
    resolver.addDependency("template-3", "template-1");
    const circular = resolver.detectCircular("template-1");
    expect(circular.length).toBeGreaterThan(0);
  });

  test("should detect missing dependencies", () => {
    const resolver = new TemplateDependencyResolver();
    resolver.addDependency("template-1", "template-2");
    const available = new Set(["template-1"]);
    const missing = resolver.detectMissing("template-1", available);
    expect(missing).toContain("template-1 depends on missing template-2");
  });
});
