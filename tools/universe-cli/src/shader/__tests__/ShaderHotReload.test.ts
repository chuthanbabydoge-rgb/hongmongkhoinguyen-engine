import { ShaderHotReload } from "../ShaderHotReload.js";

describe("ShaderHotReload", () => {
  test("should enable hot reload", () => {
    const hotReload = new ShaderHotReload();
    hotReload.enable();
    expect(hotReload.isEnabled()).toBe(true);
  });

  test("should disable hot reload", () => {
    const hotReload = new ShaderHotReload();
    hotReload.enable();
    hotReload.disable();
    expect(hotReload.isEnabled()).toBe(false);
  });

  test("should watch shader", () => {
    const hotReload = new ShaderHotReload();
    let callbackCalled = false;
    hotReload.watch("test_shader", "test.glsl", () => {
      callbackCalled = true;
    });
    expect(callbackCalled).toBe(false);
  });

  test("should unwatch shader", () => {
    const hotReload = new ShaderHotReload();
    hotReload.watch("test_shader", "test.glsl", () => {});
    hotReload.unwatch("test_shader");
    const status = hotReload.isEnabled();
    expect(status).toBe(true);
  });

  test("should clear all watchers", () => {
    const hotReload = new ShaderHotReload();
    hotReload.watch("test_shader1", "test1.glsl", () => {});
    hotReload.watch("test_shader2", "test2.glsl", () => {});
    hotReload.clear();
  });
});
