import { Texture } from "./Texture.js";

export class TextureRegistry {
  private textures = new Map<string, Texture>();

  register(texture: Texture): void {
    this.textures.set(texture.id, texture);
  }

  unregister(textureId: string): boolean {
    return this.textures.delete(textureId);
  }

  find(textureId: string): Texture | undefined {
    return this.textures.get(textureId);
  }

  list(): Texture[] {
    return Array.from(this.textures.values());
  }

  exists(textureId: string): boolean {
    return this.textures.has(textureId);
  }

  clear(): void {
    this.textures.clear();
  }
}
