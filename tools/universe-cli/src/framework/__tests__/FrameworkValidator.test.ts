import { FrameworkValidator } from "../FrameworkValidator.js";
import { Framework } from "../Framework.js";

describe("FrameworkValidator", () => {
  test("should validate valid framework", () => {
    const validator = new FrameworkValidator();
    const framework: Framework = {
      id: "@hmk/test",
      name: "@hmk/test",
      displayName: "Test Framework",
      version: "1.0.0",
      type: "game",
      author: "Test",
      description: "Test framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: ["runtime", "workspace"],
      state: "created",
      enabled: true
    };
    const result = validator.validateFramework(framework);
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  test("should reject invalid framework", () => {
    const validator = new FrameworkValidator();
    const framework: Framework = {
      id: "",
      name: "",
      displayName: "",
      version: "",
      type: "game",
      author: "Test",
      description: "Test framework",
      engine: ">=1.0.0",
      entry: "dist/index.js",
      dependencies: {},
      permissions: [],
      state: "created",
      enabled: true
    };
    const result = validator.validateFramework(framework);
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});
