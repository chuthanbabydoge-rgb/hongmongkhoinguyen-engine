import { TextureManager } from "../TextureManager.js";

describe("TextureManager", () => {
  beforeEach(() => {
    TextureManager.reset();
  });

  test("should import texture", async () => {
    const manager = TextureManager.getInstance();
    const texture = await manager.import("/path/to/texture.png", "Diffuse");
    expect(texture).toBeDefined();
  });

  test("should list textures", () => {
    const manager = TextureManager.getInstance();
    manager.import("/path/to/texture1.png", "Diffuse");
    manager.import("/path/to/texture2.png", "Normal");
    const textures = manager.list();
    expect(textures.length).toBe(2);
  });

  test("should find texture", async () => {
    const manager = TextureManager.getInstance();
    const texture = await manager.import("/path/to/texture.png", "Diffuse");
    if (texture) {
      const found = manager.find(texture.id);
      expect(found).toBe(texture);
    }
  });

  test("should validate texture", async () => {
    const manager = TextureManager.getInstance();
    const texture = await manager.import("/path/to/texture.png", "Diffuse");
    if (texture) {
      const valid = manager.validate(texture.id);
      expect(valid).toBe(true);
    }
  });

  test("should stream texture", async () => {
    const manager = TextureManager.getInstance();
    const texture = await manager.import("/path/to/texture.png", "Diffuse");
    if (texture) {
      const streamed = manager.stream(texture.id, 10);
      expect(streamed).toBe(true);
    }
  });

  test("should add to cache", async () => {
    const manager = TextureManager.getInstance();
    const texture = await manager.import("/path/to/texture.png", "Diffuse");
    if (texture) {
      const cached = manager.addToCache(texture.id);
      expect(cached).toBe(true);
    }
  });
});
