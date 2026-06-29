export interface TextureView {
  id: string;
  textureId: string;
  format: string;
  dimension: "texture2d" | "texture2dArray" | "textureCube" | "textureCubeArray" | "texture3d";
  baseMipLevel: number;
  mipLevelCount: number;
  baseArrayLayer: number;
  arrayLayerCount: number;
}

export class TextureViewBuilder {
  private view: Partial<TextureView> = {
    baseMipLevel: 0,
    mipLevelCount: 1,
    baseArrayLayer: 0,
    arrayLayerCount: 1
  };

  setTextureId(textureId: string): this {
    this.view.textureId = textureId;
    return this;
  }

  setFormat(format: string): this {
    this.view.format = format;
    return this;
  }

  setDimension(dimension: TextureView["dimension"]): this {
    this.view.dimension = dimension;
    return this;
  }

  setBaseMipLevel(level: number): this {
    this.view.baseMipLevel = level;
    return this;
  }

  setMipLevelCount(count: number): this {
    this.view.mipLevelCount = count;
    return this;
  }

  setBaseArrayLayer(layer: number): this {
    this.view.baseArrayLayer = layer;
    return this;
  }

  setArrayLayerCount(count: number): this {
    this.view.arrayLayerCount = count;
    return this;
  }

  build(): TextureView {
    if (!this.view.textureId || !this.view.format || !this.view.dimension) {
      throw new Error("Incomplete texture view");
    }
    return {
      id: `view_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      textureId: this.view.textureId,
      format: this.view.format,
      dimension: this.view.dimension,
      baseMipLevel: this.view.baseMipLevel!,
      mipLevelCount: this.view.mipLevelCount!,
      baseArrayLayer: this.view.baseArrayLayer!,
      arrayLayerCount: this.view.arrayLayerCount!
    };
  }
}
