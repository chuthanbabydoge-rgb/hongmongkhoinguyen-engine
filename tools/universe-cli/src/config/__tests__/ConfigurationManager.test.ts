import { ConfigurationManager } from "../ConfigurationManager.js";
import { ConfigurationSchema } from "../ConfigurationSchema.js";

describe("ConfigurationManager", () => {
  beforeEach(() => {
    ConfigurationManager.reset();
  });

  test("should load configuration", () => {
    const manager = ConfigurationManager.getInstance();
    manager.load({ scope: "workspace", root: process.cwd() });
    expect(manager.list("workspace")).toBeDefined();
  });

  test("should get configuration value", () => {
    const manager = ConfigurationManager.getInstance();
    manager.load({ scope: "workspace", root: process.cwd() });
    manager.set("testKey", "testValue", "workspace");
    expect(manager.get("testKey", "workspace")).toBe("testValue");
  });

  test("should set configuration value", () => {
    const manager = ConfigurationManager.getInstance();
    manager.load({ scope: "workspace", root: process.cwd() });
    manager.set("testKey", "testValue", "workspace");
    expect(manager.has("testKey", "workspace")).toBe(true);
  });

  test("should remove configuration value", () => {
    const manager = ConfigurationManager.getInstance();
    manager.load({ scope: "workspace", root: process.cwd() });
    manager.set("testKey", "testValue", "workspace");
    manager.remove("testKey", "workspace");
    expect(manager.has("testKey", "workspace")).toBe(false);
  });

  test("should validate configuration", () => {
    const manager = ConfigurationManager.getInstance();
    manager.load({ scope: "workspace", root: process.cwd() });
    const schema: ConfigurationSchema = {
      testKey: { type: "string", required: true }
    };
    const result = manager.validate("workspace", schema);
    expect(result).toHaveProperty("valid");
  });
});
