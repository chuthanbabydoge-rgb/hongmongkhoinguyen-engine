import { TextureCache } from "../TextureCache.js";
import { Texture, createTextureId, TextureType } from "../Texture.js";

describe("TextureCache", () => {
  test("should create cache", () => {
    const cache = new TextureCache();
    expect(cache).toBeDefined();
  });

  test("should add texture", () => {
    const cache = new TextureCache();
    const texture: Texture = {
      id: createTextureId(),
      name: "TestTexture",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 1024,
      height: 1024,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture.png"
    };
    cache.add(texture);
    const found = cache.get(texture.id);
    expect(found).toBe(texture);
  });

  test("should unload texture", () => {
    const cache = new TextureCache();
    const texture: Texture = {
      id: createTextureId(),
      name: "TestTexture",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 1024,
      height: 1024,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture.png"
    };
    cache.add(texture);
    const unloaded = cache.unload(texture.id);
    expect(unloaded).toBe(true);
  });

  test("should get statistics", () => {
    const cache = new TextureCache();
    const texture: Texture = {
      id: createTextureId(),
      name: "TestTexture",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 1024,
      height: 1024,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture.png"
    };
    cache.add(texture);
    const stats = cache.getStatistics();
    expect(stats.count).toBe(1);
  });

  test("should clear cache", () => {
    const cache = new TextureCache();
    const texture: Texture = {
      id: createTextureId(),
      name: "TestTexture",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 1024,
      height: 1024,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture.png"
    };
    cache.add(texture);
    cache.clear();
    const stats = cache.getStatistics();
    expect(stats.count).toBe(0);
  });
});
