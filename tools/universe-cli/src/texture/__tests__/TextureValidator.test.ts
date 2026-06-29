import { TextureValidator } from "../TextureValidator.js";
import { Texture, createTextureId, TextureType } from "../Texture.js";

describe("TextureValidator", () => {
  test("should validate valid texture", () => {
    const validator = new TextureValidator();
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
    const result = validator.validate(texture);
    expect(result.valid).toBe(true);
  });

  test("should validate invalid texture", () => {
    const validator = new TextureValidator();
    const texture = {} as Texture;
    const result = validator.validate(texture);
    expect(result.valid).toBe(false);
  });

  test("should validate format", () => {
    const validator = new TextureValidator();
    const result = validator.validateFormat("PNG");
    expect(result.valid).toBe(true);
  });

  test("should validate invalid format", () => {
    const validator = new TextureValidator();
    const result = validator.validateFormat("INVALID");
    expect(result.valid).toBe(false);
  });
});
