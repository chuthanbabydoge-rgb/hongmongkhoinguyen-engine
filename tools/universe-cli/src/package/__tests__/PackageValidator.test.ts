import { PackageValidator, PackageManifest } from "../PackageValidator.js";
import { PackageManifestParser } from "../PackageManifest.js";

describe("PackageValidator", () => {
  test("should validate valid manifest", () => {
    const validator = new PackageValidator();
    const manifest: PackageManifest = {
      name: "@hmk/test",
      version: "1.0.0",
      type: "plugin",
      description: "Test package",
      author: "Test Author",
      license: "MIT"
    };
    const result = validator.validateManifest(manifest);
    expect(result.valid).toBe(true);
  });

  test("should reject invalid package name", () => {
    const validator = new PackageValidator();
    const manifest: PackageManifest = {
      name: "Invalid_Name",
      version: "1.0.0",
      type: "plugin"
    };
    const result = validator.validateManifest(manifest);
    expect(result.valid).toBe(false);
  });

  test("should reject invalid version", () => {
    const validator = new PackageValidator();
    const manifest: PackageManifest = {
      name: "@hmk/test",
      version: "invalid",
      type: "plugin"
    };
    const result = validator.validateManifest(manifest);
    expect(result.valid).toBe(false);
  });

  test("should warn about missing description", () => {
    const validator = new PackageValidator();
    const manifest: PackageManifest = {
      name: "@hmk/test",
      version: "1.0.0",
      type: "plugin"
    };
    const result = validator.validateManifest(manifest);
    expect(result.warnings).toContain("Package description is recommended");
  });
});
