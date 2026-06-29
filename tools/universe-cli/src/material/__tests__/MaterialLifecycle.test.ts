import { MaterialLifecycle } from "../MaterialLifecycle.js";

describe("MaterialLifecycle", () => {
  test("should create lifecycle", () => {
    const lifecycle = new MaterialLifecycle();
    expect(lifecycle.getState()).toBe("Created");
  });

  test("should set state", () => {
    const lifecycle = new MaterialLifecycle();
    lifecycle.setState("Imported");
    expect(lifecycle.getState()).toBe("Imported");
  });

  test("should check transition", () => {
    const lifecycle = new MaterialLifecycle();
    const canTransition = lifecycle.canTransition("Imported");
    expect(canTransition).toBe(true);
  });

  test("should transition", () => {
    const lifecycle = new MaterialLifecycle();
    const success = lifecycle.transition("Imported");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Imported");
  });

  test("should get history", () => {
    const lifecycle = new MaterialLifecycle();
    lifecycle.transition("Imported");
    const history = lifecycle.getHistory();
    expect(history.length).toBe(2);
  });
});
