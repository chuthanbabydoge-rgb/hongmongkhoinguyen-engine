import { RendererLifecycle } from "../RendererLifecycle.js";

describe("RendererLifecycle", () => {
  test("should create lifecycle", () => {
    const lifecycle = new RendererLifecycle();
    expect(lifecycle.getState()).toBe("Created");
  });

  test("should set state", () => {
    const lifecycle = new RendererLifecycle();
    lifecycle.setState("Initialized");
    expect(lifecycle.getState()).toBe("Initialized");
  });

  test("should check transition", () => {
    const lifecycle = new RendererLifecycle();
    const canTransition = lifecycle.canTransition("Initialized");
    expect(canTransition).toBe(true);
  });

  test("should transition", () => {
    const lifecycle = new RendererLifecycle();
    const success = lifecycle.transition("Initialized");
    expect(success).toBe(true);
    expect(lifecycle.getState()).toBe("Initialized");
  });

  test("should get history", () => {
    const lifecycle = new RendererLifecycle();
    lifecycle.transition("Initialized");
    const history = lifecycle.getHistory();
    expect(history.length).toBe(2);
  });
});
