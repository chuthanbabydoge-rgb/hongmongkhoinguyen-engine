import { TextureDescriptor } from "./TextureDescriptor.js";

export interface Texture2D {
  id: string;
  width: number;
  height: number;
  format: string;
  mipLevels: number;
  descriptor: TextureDescriptor;
  data?: ArrayBuffer;
}

export class Texture2DBuilder {
  private texture: Partial<Texture2D> = {
    mipLevels: 1
  };

  setId(id: string): this {
    this.texture.id = id;
    return this;
  }

  setWidth(width: number): this {
    this.texture.width = width;
    return this;
  }

  setHeight(height: number): this {
    this.texture.height = height;
    return this;
  }

  setFormat(format: string): this {
    this.texture.format = format;
    return this;
  }

  setMipLevels(mipLevels: number): this {
    this.texture.mipLevels = mipLevels;
    return this;
  }

  setDescriptor(descriptor: TextureDescriptor): this {
    this.texture.descriptor = descriptor;
    return this;
  }

  setData(data: ArrayBuffer): this {
    this.texture.data = data;
    return this;
  }

  build(): Texture2D {
    if (!this.texture.id || !this.texture.width || !this.texture.height || !this.texture.format) {
      throw new Error("Incomplete texture 2D");
    }
    return {
      id: this.texture.id,
      width: this.texture.width,
      height: this.texture.height,
      format: this.texture.format,
      mipLevels: this.texture.mipLevels!,
      descriptor: this.texture.descriptor || {
        width: this.texture.width,
        height: this.texture.height,
        format: this.texture.format as any,
        type: "texture2d",
        mipLevels: this.texture.mipLevels!,
        usage: "sampled"
      },
      data: this.texture.data
    };
  }
}
