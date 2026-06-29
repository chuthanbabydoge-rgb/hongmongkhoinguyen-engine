import { Texture } from "./Texture.js";

export class TextureExporter {
  async export(texture: Texture, path: string): Promise<boolean> {
    try {
      // Placeholder for actual texture export
      return true;
    } catch {
      return false;
    }
  }

  async exportMultiple(textures: Texture[], basePath: string): Promise<boolean> {
    for (const texture of textures) {
      const path = `${basePath}/${texture.id}.${texture.format.toLowerCase()}`;
      const exported = await this.export(texture, path);
      if (!exported) {
        return false;
      }
    }
    return true;
  }
}
