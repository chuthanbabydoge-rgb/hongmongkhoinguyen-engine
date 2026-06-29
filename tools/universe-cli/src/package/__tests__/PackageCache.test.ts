import { PackageCache } from "../PackageCache.js";
import fs from "node:fs";
import path from "node:path";

describe("PackageCache", () => {
  const testCacheDir = path.join(process.cwd(), ".test-cache");

  beforeEach(() => {
    if (fs.existsSync(testCacheDir)) {
      fs.rmSync(testCacheDir, { recursive: true, force: true });
    }
  });

  afterEach(() => {
    if (fs.existsSync(testCacheDir)) {
      fs.rmSync(testCacheDir, { recursive: true, force: true });
    }
  });

  test("should create cache directory", () => {
    const cache = new PackageCache(testCacheDir);
    expect(fs.existsSync(cache["cacheDir"])).toBe(true);
  });

  test("should set and get package", () => {
    const cache = new PackageCache(testCacheDir);
    const data = Buffer.from("test data");
    cache.set("test-package", "1.0.0", data);
    const retrieved = cache.get("test-package", "1.0.0");
    expect(retrieved).toEqual(data);
  });

  test("should check if package exists", () => {
    const cache = new PackageCache(testCacheDir);
    const data = Buffer.from("test data");
    cache.set("test-package", "1.0.0", data);
    expect(cache.has("test-package", "1.0.0")).toBe(true);
    expect(cache.has("test-package", "2.0.0")).toBe(false);
  });

  test("should remove package", () => {
    const cache = new PackageCache(testCacheDir);
    const data = Buffer.from("test data");
    cache.set("test-package", "1.0.0", data);
    cache.remove("test-package", "1.0.0");
    expect(cache.has("test-package", "1.0.0")).toBe(false);
  });

  test("should clean cache", () => {
    const cache = new PackageCache(testCacheDir);
    const data = Buffer.from("test data");
    cache.set("test-package", "1.0.0", data);
    cache.clean();
    expect(cache.has("test-package", "1.0.0")).toBe(false);
  });
});
