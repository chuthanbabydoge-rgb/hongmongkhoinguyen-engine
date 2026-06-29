import { RendererManager } from "../RendererManager.js";

describe("RendererManager", () => {
  beforeEach(() => {
    RendererManager.reset();
  });

  test("should initialize", () => {
    const manager = RendererManager.getInstance();
    manager.initialize();
    expect(manager.status()).toBe("Initialized");
  });

  test("should start", () => {
    const manager = RendererManager.getInstance();
    manager.start();
    expect(manager.status()).toBe("Running");
  });

  test("should stop", () => {
    const manager = RendererManager.getInstance();
    manager.start();
    manager.stop();
    expect(manager.status()).toBe("Stopped");
  });

  test("should pause", () => {
    const manager = RendererManager.getInstance();
    manager.start();
    manager.pause();
    expect(manager.status()).toBe("Paused");
  });

  test("should resume", () => {
    const manager = RendererManager.getInstance();
    manager.start();
    manager.pause();
    manager.resume();
    expect(manager.status()).toBe("Running");
  });

  test("should validate", () => {
    const manager = RendererManager.getInstance();
    const valid = manager.validate();
    expect(valid).toBe(true);
  });
});
