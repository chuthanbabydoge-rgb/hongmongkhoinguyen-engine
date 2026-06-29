import { PackageVersion } from "../PackageVersion.js";

describe("PackageVersion", () => {
  test("should parse version", () => {
    const version = PackageVersion.parse("1.2.3");
    expect(version).toEqual({ major: 1, minor: 2, patch: 3 });
  });

  test("should parse version with prerelease", () => {
    const version = PackageVersion.parse("1.2.3-beta");
    expect(version).toEqual({ major: 1, minor: 2, patch: 3, prerelease: "beta" });
  });

  test("should format version", () => {
    const version = PackageVersion.format({ major: 1, minor: 2, patch: 3 });
    expect(version).toBe("1.2.3");
  });

  test("should satisfy exact version", () => {
    expect(PackageVersion.satisfies("1.2.3", "1.2.3")).toBe(true);
    expect(PackageVersion.satisfies("1.2.3", "1.2.4")).toBe(false);
  });

  test("should satisfy caret range", () => {
    expect(PackageVersion.satisfies("1.2.3", "^1.2.0")).toBe(true);
    expect(PackageVersion.satisfies("1.2.3", "^1.0.0")).toBe(true);
    expect(PackageVersion.satisfies("1.2.3", "^2.0.0")).toBe(false);
  });

  test("should satisfy tilde range", () => {
    expect(PackageVersion.satisfies("1.2.3", "~1.2.0")).toBe(true);
    expect(PackageVersion.satisfies("1.2.3", "~1.2.3")).toBe(true);
    expect(PackageVersion.satisfies("1.3.0", "~1.2.0")).toBe(false);
  });

  test("should compare versions", () => {
    expect(PackageVersion.compare("1.2.3", "1.2.4")).toBe(-1);
    expect(PackageVersion.compare("1.2.4", "1.2.3")).toBe(1);
    expect(PackageVersion.compare("1.2.3", "1.2.3")).toBe(0);
  });
});
