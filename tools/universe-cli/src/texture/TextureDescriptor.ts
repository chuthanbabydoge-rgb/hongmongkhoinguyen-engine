export interface TextureDescriptor {
  width: number;
  height: number;
  depth?: number;
  format: "rgba8" | "rgb8" | "r8" | "rgba16f" | "rgb16f" | "r16f" | "rgba32f" | "rgb32f" | "r32f" | "depth24" | "depth32";
  type: "texture2d" | "texture3d" | "textureCube" | "textureArray";
  mipLevels: number;
  arrayLayers?: number;
  usage: "sampled" | "storage" | "renderTarget" | "depthStencil" | "transferSrc" | "transferDst";
  samples?: number;
}

export class TextureDescriptorBuilder {
  private descriptor: Partial<TextureDescriptor> = {
    width: 1,
    height: 1,
    format: "rgba8",
    type: "texture2d",
    mipLevels: 1,
    usage: "sampled"
  };

  setWidth(width: number): this {
    this.descriptor.width = width;
    return this;
  }

  setHeight(height: number): this {
    this.descriptor.height = height;
    return this;
  }

  setDepth(depth: number): this {
    this.descriptor.depth = depth;
    return this;
  }

  setFormat(format: TextureDescriptor["format"]): this {
    this.descriptor.format = format;
    return this;
  }

  setType(type: TextureDescriptor["type"]): this {
    this.descriptor.type = type;
    return this;
  }

  setMipLevels(mipLevels: number): this {
    this.descriptor.mipLevels = mipLevels;
    return this;
  }

  setArrayLayers(arrayLayers: number): this {
    this.descriptor.arrayLayers = arrayLayers;
    return this;
  }

  setUsage(usage: TextureDescriptor["usage"]): this {
    this.descriptor.usage = usage;
    return this;
  }

  setSamples(samples: number): this {
    this.descriptor.samples = samples;
    return this;
  }

  build(): TextureDescriptor {
    if (!this.descriptor.width || !this.descriptor.height || !this.descriptor.format || !this.descriptor.type || !this.descriptor.mipLevels || !this.descriptor.usage) {
      throw new Error("Incomplete texture descriptor");
    }
    return this.descriptor as TextureDescriptor;
  }
}
