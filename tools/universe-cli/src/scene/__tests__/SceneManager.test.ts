import { SceneManager } from "../SceneManager.js";

describe("SceneManager", () => {
  test("should initialize", async () => {
    const manager = await SceneManager.getInstance();
    expect(manager).toBeDefined();
  });

  test("should list scenes", async () => {
    const manager = await SceneManager.getInstance();
    const scenes = manager.list();
    expect(Array.isArray(scenes)).toBe(true);
  });

  test("should create scene", async () => {
    const manager = await SceneManager.getInstance();
    const scene = await manager.create("TestScene");
    expect(scene).toBeDefined();
    expect(scene?.name).toBe("TestScene");
  });
});
