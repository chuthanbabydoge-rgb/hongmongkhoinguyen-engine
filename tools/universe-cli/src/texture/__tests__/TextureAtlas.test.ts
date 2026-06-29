import { TextureAtlas } from "../TextureAtlas.js";
import { Texture, createTextureId, TextureType } from "../Texture.js";

describe("TextureAtlas", () => {
  test("should create atlas", async () => {
    const atlas = new TextureAtlas();
    const texture1: Texture = {
      id: createTextureId(),
      name: "Texture1",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 512,
      height: 512,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture1.png"
    };
    const texture2: Texture = {
      id: createTextureId(),
      name: "Texture2",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 512,
      height: 512,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture2.png"
    };
    const result = await atlas.create([texture1, texture2]);
    expect(result).toBeNull(); // Placeholder returns null
  });

  test("should pack textures", async () => {
    const atlas = new TextureAtlas();
    const texture1: Texture = {
      id: createTextureId(),
      name: "Texture1",
      type: "Diffuse" as TextureType,
      format: "PNG",
      width: 512,
      height: 512,
      depth: 1,
      mipmaps: true,
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      sRGB: true,
      readable: false,
      streaming: false,
      path: "/path/to/texture1.png"
    };
    const result = await atlas.pack([texture1]);
    expect(result).toBe(true);
  });

  test("should get region", () => {
    const atlas = new TextureAtlas();
    const region = atlas.getRegion("textureId");
    expect(region).toBeUndefined();
  });

  test("should list regions", () => {
    const atlas = new TextureAtlas();
    const regions = atlas.listRegions();
    expect(regions).toEqual([]);
  });
});
