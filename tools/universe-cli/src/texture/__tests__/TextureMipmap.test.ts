import { TextureMipmapGenerator } from "../TextureMipmap.js";

describe("TextureMipmap", () => {
  test("should generate mipmaps", () => {
    const levels = TextureMipmapGenerator.generateMipmaps(512, 512);
    expect(levels.length).toBeGreaterThan(0);
    expect(levels[0].width).toBe(512);
    expect(levels[0].height).toBe(512);
  });

  test("should calculate mipmap count", () => {
    const count = TextureMipmapGenerator.calculateMipmapCount(512, 512);
    expect(count).toBe(10);
  });

  test("should get mipmap size", () => {
    const size = TextureMipmapGenerator.getMipmapSize(512, 1);
    expect(size).toBe(256);
  });

  test("should respect max levels", () => {
    const levels = TextureMipmapGenerator.generateMipmaps(512, 512, 5);
    expect(levels.length).toBe(5);
  });
});
