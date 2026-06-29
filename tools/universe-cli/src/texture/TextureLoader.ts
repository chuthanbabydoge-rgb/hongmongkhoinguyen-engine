import { Texture } from "./Texture.js";

export class TextureLoader {
  async load(path: string): Promise<Texture | null> {
    try {
      // Placeholder for actual texture loading
      return null;
    } catch {
      return null;
    }
  }

  async loadMultiple(paths: string[]): Promise<Texture[]> {
    const textures: Texture[] = [];
    for (const path of paths) {
      const texture = await this.load(path);
      if (texture) {
        textures.push(texture);
      }
    }
    return textures;
  }
}
