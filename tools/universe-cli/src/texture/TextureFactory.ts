import { Texture, TextureType, createTextureId, FilterMode, WrapMode } from "./Texture.js";

export class TextureFactory {
  create(name: string, type: TextureType): Texture {
    return {
      id: createTextureId(),
      name,
      type,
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
      path: ""
    };
  }

  clone(texture: Texture): Texture {
    return {
      ...texture,
      id: createTextureId()
    };
  }

  destroy(texture: Texture): void {
    // Cleanup if needed
  }
}
