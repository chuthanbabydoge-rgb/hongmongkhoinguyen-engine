import { FrameworkValidator } from "../FrameworkValidator.js";
import { FrameworkRegistry } from "../FrameworkRegistry.js";
import { ModuleRegistry } from "../../modules/ModuleRegistry.js";
import { BaseFramework } from "../BaseFramework.js";
import { Module } from "../../modules/Module.js";
import fs from "node:fs";
import path from "node:path";

class TestFramework extends BaseFramework {
  id = "test-framework";
  name = "Test Framework";
  description = "Test";
  version = "1.0.0";
  author = "Test";
  category = "test";
  tags = [];
  modules = ["module1"];
  dependencies = [];
}

class InvalidFramework extends BaseFramework {
  id = "invalid-framework";
  name = "Invalid Framework";
  description = "Test";
  version = "1.0.0";
  author = "Test";
  category = "test";
  tags = [];
  modules = ["nonexistent-module"];
  dependencies = ["nonexistent-framework"];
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

describe("FrameworkValidator", () => {
  let validator: FrameworkValidator;
  let frameworkRegistry: FrameworkRegistry;
  let moduleRegistry: ModuleRegistry;
  let testProjectRoot: string;

  beforeEach(() => {
    frameworkRegistry = new FrameworkRegistry();
    moduleRegistry = new ModuleRegistry();
    validator = new FrameworkValidator(frameworkRegistry, moduleRegistry);
    
    testProjectRoot = path.join(process.cwd(), "test-project");
    fs.mkdirSync(testProjectRoot, { recursive: true });
    fs.writeFileSync(path.join(testProjectRoot, "hongmeng.json"), JSON.stringify({ modules: [] }, null, 2));
    fs.mkdirSync(path.join(testProjectRoot, "frameworks", "test-framework"), { recursive: true });
  });

  afterEach(() => {
    if (fs.existsSync(testProjectRoot)) {
      fs.rmSync(testProjectRoot, { recursive: true, force: true });
    }
  });

  test("should validate existing framework", () => {
    frameworkRegistry.register(new TestFramework());
    moduleRegistry.register(new TestModule());
    
    const result = validator.validate("test-framework", testProjectRoot);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("should fail for nonexistent framework", () => {
    const result = validator.validate("nonexistent", testProjectRoot);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Framework not found: nonexistent");
  });

  test("should detect missing modules", () => {
    frameworkRegistry.register(new InvalidFramework());
    moduleRegistry.register(new TestModule());
    
    const result = validator.validate("invalid-framework", testProjectRoot);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("Module not available: nonexistent-module"))).toBe(true);
  });

  test("should detect missing dependencies", () => {
    frameworkRegistry.register(new InvalidFramework());
    moduleRegistry.register(new TestModule());
    
    const result = validator.validate("invalid-framework", testProjectRoot);
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes("Framework dependency not available: nonexistent-framework"))).toBe(true);
  });

  test("should detect uninstalled framework", () => {
    frameworkRegistry.register(new TestFramework());
    moduleRegistry.register(new TestModule());
    
    const result = validator.validate("test-framework", path.join(process.cwd(), "nonexistent"));
    expect(result.valid).toBe(false);
  });

  test("should validate all frameworks", () => {
    frameworkRegistry.register(new TestFramework());
    moduleRegistry.register(new TestModule());
    
    const results = validator.validateAll(testProjectRoot);
    expect(results.has("test-framework")).toBe(true);
    expect(results.get("test-framework")?.valid).toBe(true);
  });

  test("should add custom validation rule", () => {
    frameworkRegistry.register(new TestFramework());
    moduleRegistry.register(new TestModule());
    
    validator.addRule({
      name: "custom-rule",
      validate: () => ({
        valid: false,
        errors: ["Custom error"],
        warnings: []
      })
    });
    
    const result = validator.validate("test-framework", testProjectRoot);
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Custom error");
  });

  test("should remove validation rule", () => {
    validator.removeRule("framework-exists");
    const rules = validator.getRules();
    expect(rules).not.toContain("framework-exists");
  });

  test("should list validation rules", () => {
    const rules = validator.getRules();
    expect(rules.length).toBeGreaterThan(0);
    expect(rules).toContain("framework-exists");
  });
});
