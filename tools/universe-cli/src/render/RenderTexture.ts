export interface RenderTexture {
  id: string;
  width: number;
  height: number;
  format: string;
  usage: string[];
  samples: number;
}

export class RenderTextureManager {
  private textures = new Map<string, RenderTexture>();

  createTexture(id: string, width: number, height: number, format: string, samples: number = 1): RenderTexture {
    const texture: RenderTexture = {
      id,
      width,
      height,
      format,
      usage: [],
      samples
    };
    this.textures.set(id, texture);
    return texture;
  }

  getTexture(id: string): RenderTexture | undefined {
    return this.textures.get(id);
  }

  removeTexture(id: string): boolean {
    return this.textures.delete(id);
  }

  listTextures(): RenderTexture[] {
    return Array.from(this.textures.values());
  }
}
