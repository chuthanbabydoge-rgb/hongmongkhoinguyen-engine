import { FrameworkConfigManager, FrameworkConfig } from "../FrameworkConfig.js";

describe("FrameworkConfigManager", () => {
  let configManager: FrameworkConfigManager;

  beforeEach(() => {
    configManager = new FrameworkConfigManager();
  });

  test("should set and get config", () => {
    const config: FrameworkConfig = {
      id: "test-framework",
      enabled: true,
      settings: { key: "value" },
      moduleOverrides: { module1: true },
      customPaths: { assets: "/custom/path" }
    };
    configManager.setConfig(config);
    const retrieved = configManager.getConfig("test-framework");
    expect(retrieved).toEqual(config);
  });

  test("should enable framework", () => {
    configManager.enableFramework("test-framework");
    expect(configManager.isFrameworkEnabled("test-framework")).toBe(true);
  });

  test("should disable framework", () => {
    configManager.enableFramework("test-framework");
    configManager.disableFramework("test-framework");
    expect(configManager.isFrameworkEnabled("test-framework")).toBe(false);
  });

  test("should return true for enabled framework by default", () => {
    expect(configManager.isFrameworkEnabled("nonexistent")).toBe(true);
  });

  test("should set module override", () => {
    configManager.setModuleOverride("test-framework", "module1", false);
    expect(configManager.isModuleEnabled("test-framework", "module1")).toBe(false);
  });

  test("should return true for module by default", () => {
    expect(configManager.isModuleEnabled("test-framework", "module1")).toBe(true);
  });

  test("should set and get setting", () => {
    configManager.setSetting("test-framework", "key", "value");
    expect(configManager.getSetting("test-framework", "key")).toBe("value");
  });

  test("should set and get custom path", () => {
    configManager.setCustomPath("test-framework", "assets", "/custom/path");
    expect(configManager.getCustomPath("test-framework", "assets")).toBe("/custom/path");
  });

  test("should list all configs", () => {
    configManager.setConfig({ id: "framework1", enabled: true, settings: {}, moduleOverrides: {}, customPaths: {} });
    configManager.setConfig({ id: "framework2", enabled: false, settings: {}, moduleOverrides: {}, customPaths: {} });
    const configs = configManager.listConfigs();
    expect(configs).toHaveLength(2);
  });

  test("should clear all configs", () => {
    configManager.setConfig({ id: "test", enabled: true, settings: {}, moduleOverrides: {}, customPaths: {} });
    configManager.clear();
    expect(configManager.listConfigs()).toHaveLength(0);
  });

  test("should remove config", () => {
    configManager.setConfig({ id: "test", enabled: true, settings: {}, moduleOverrides: {}, customPaths: {} });
    configManager.removeConfig("test");
    expect(configManager.getConfig("test")).toBeUndefined();
  });
});
