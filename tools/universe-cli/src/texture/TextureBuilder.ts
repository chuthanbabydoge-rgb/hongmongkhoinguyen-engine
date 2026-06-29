import { Texture, TextureType, FilterMode, WrapMode, createTextureId } from "./Texture.js";

export class TextureBuilder {
  private texture: Texture | null = null;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.texture = null;
  }

  setName(name: string): TextureBuilder {
    if (this.texture) {
      this.texture.name = name;
    }
    return this;
  }

  setType(type: TextureType): TextureBuilder {
    if (this.texture) {
      this.texture.type = type;
    }
    return this;
  }

  setFormat(format: string): TextureBuilder {
    if (this.texture) {
      this.texture.format = format as any;
    }
    return this;
  }

  setDimensions(width: number, height: number, depth: number = 1): TextureBuilder {
    if (this.texture) {
      this.texture.width = width;
      this.texture.height = height;
      this.texture.depth = depth;
    }
    return this;
  }

  setMipmaps(mipmaps: boolean): TextureBuilder {
    if (this.texture) {
      this.texture.mipmaps = mipmaps;
    }
    return this;
  }

  setFilterMode(filterMode: FilterMode): TextureBuilder {
    if (this.texture) {
      this.texture.filterMode = filterMode;
    }
    return this;
  }

  setWrapMode(wrapMode: WrapMode): TextureBuilder {
    if (this.texture) {
      this.texture.wrapMode = wrapMode;
    }
    return this;
  }

  setAnisotropy(anisotropy: number): TextureBuilder {
    if (this.texture) {
      this.texture.anisotropy = anisotropy;
    }
    return this;
  }

  setSRGB(sRGB: boolean): TextureBuilder {
    if (this.texture) {
      this.texture.sRGB = sRGB;
    }
    return this;
  }

  setReadable(readable: boolean): TextureBuilder {
    if (this.texture) {
      this.texture.readable = readable;
    }
    return this;
  }

  setStreaming(streaming: boolean): TextureBuilder {
    if (this.texture) {
      this.texture.streaming = streaming;
    }
    return this;
  }

  setPath(path: string): TextureBuilder {
    if (this.texture) {
      this.texture.path = path;
    }
    return this;
  }

  build(name: string, type: TextureType): Texture {
    this.texture = {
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
    return this.texture;
  }

  getTexture(): Texture | null {
    return this.texture;
  }
}
