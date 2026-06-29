import { LifecycleHook, LifecycleHookName } from "../LifecycleHook";

describe("LifecycleHook", () => {
  test("should create hook with beforeInitialize name", () => {
    const hook: LifecycleHook = {
      name: "beforeInitialize",
      callback: async () => {}
    };
    expect(hook.name).toBe("beforeInitialize");
    expect(typeof hook.callback).toBe("function");
  });

  test("should create hook with afterInitialize name", () => {
    const hook: LifecycleHook = {
      name: "afterInitialize",
      callback: async () => {}
    };
    expect(hook.name).toBe("afterInitialize");
  });

  test("should create hook with beforeLoad name", () => {
    const hook: LifecycleHook = {
      name: "beforeLoad",
      callback: async () => {}
    };
    expect(hook.name).toBe("beforeLoad");
  });

  test("should create hook with afterLoad name", () => {
    const hook: LifecycleHook = {
      name: "afterLoad",
      callback: async () => {}
    };
    expect(hook.name).toBe("afterLoad");
  });

  test("should create hook with beforeStart name", () => {
    const hook: LifecycleHook = {
      name: "beforeStart",
      callback: async () => {}
    };
    expect(hook.name).toBe("beforeStart");
  });

  test("should create hook with afterStart name", () => {
    const hook: LifecycleHook = {
      name: "afterStart",
      callback: async () => {}
    };
    expect(hook.name).toBe("afterStart");
  });

  test("should create hook with beforeStop name", () => {
    const hook: LifecycleHook = {
      name: "beforeStop",
      callback: async () => {}
    };
    expect(hook.name).toBe("beforeStop");
  });

  test("should create hook with afterStop name", () => {
    const hook: LifecycleHook = {
      name: "afterStop",
      callback: async () => {}
    };
    expect(hook.name).toBe("afterStop");
  });

  test("should create hook with beforeDestroy name", () => {
    const hook: LifecycleHook = {
      name: "beforeDestroy",
      callback: async () => {}
    };
    expect(hook.name).toBe("beforeDestroy");
  });

  test("should create hook with afterDestroy name", () => {
    const hook: LifecycleHook = {
      name: "afterDestroy",
      callback: async () => {}
    };
    expect(hook.name).toBe("afterDestroy");
  });

  test("should execute callback", async () => {
    let executed = false;
    const hook: LifecycleHook = {
      name: "beforeInitialize",
      callback: async () => {
        executed = true;
      }
    };
    await hook.callback();
    expect(executed).toBe(true);
  });

  test("should support synchronous callback", () => {
    let executed = false;
    const hook: LifecycleHook = {
      name: "beforeInitialize",
      callback: () => {
        executed = true;
      }
    };
    hook.callback();
    expect(executed).toBe(true);
  });
});
