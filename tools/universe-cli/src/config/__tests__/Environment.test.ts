import { EnvironmentManager } from "../Environment.js";

describe("EnvironmentManager", () => {
  beforeEach(() => {
    EnvironmentManager.getInstance().setEnvironment("development");
  });

  test("should set environment", () => {
    const manager = EnvironmentManager.getInstance();
    manager.setEnvironment("production");
    expect(manager.getEnvironment()).toBe("production");
  });

  test("should check development", () => {
    const manager = EnvironmentManager.getInstance();
    manager.setEnvironment("development");
    expect(manager.isDevelopment()).toBe(true);
  });

  test("should check production", () => {
    const manager = EnvironmentManager.getInstance();
    manager.setEnvironment("production");
    expect(manager.isProduction()).toBe(true);
  });

  test("should get from NODE_ENV", () => {
    const originalEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = "production";
    const env = EnvironmentManager.fromNodeEnv();
    expect(env).toBe("production");
    process.env.NODE_ENV = originalEnv;
  });
});
