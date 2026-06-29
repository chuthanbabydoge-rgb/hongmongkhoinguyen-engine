import { LifecycleHook, LifecycleHookName } from "../LifecycleHook.js";

describe("LifecycleHook", () => {
  test("should create hook with name and callback", () => {
    const callback = jest.fn();
    const hook: LifecycleHook = {
      name: "beforeStart" as LifecycleHookName,
      callback
    };
    expect(hook.name).toBe("beforeStart");
    expect(hook.callback).toBe(callback);
  });

  test("should execute hook callback", async () => {
    const callback = jest.fn();
    const hook: LifecycleHook = {
      name: "beforeStart" as LifecycleHookName,
      callback
    };
    await hook.callback();
    expect(callback).toHaveBeenCalled();
  });

  test("should support all hook names", () => {
    const hookNames: LifecycleHookName[] = [
      "beforeInitialize",
      "afterInitialize",
      "beforeLoad",
      "afterLoad",
      "beforeStart",
      "afterStart",
      "beforeStop",
      "afterStop",
      "beforeDestroy",
      "afterDestroy"
    ];

    hookNames.forEach((name) => {
      const hook: LifecycleHook = {
        name,
        callback: () => {}
      };
      expect(hook.name).toBe(name);
    });
  });
});
