import { Texture } from "./Texture.js";

export class TextureArray {
  private textures: Texture[] = [];

  add(texture: Texture): void {
    this.textures.push(texture);
  }

  remove(textureId: string): boolean {
    const index = this.textures.findIndex(t => t.id === textureId);
    if (index !== -1) {
      this.textures.splice(index, 1);
      return true;
    }
    return false;
  }

  get(index: number): Texture | undefined {
    return this.textures[index];
  }

  list(): Texture[] {
    return [...this.textures];
  }

  count(): number {
    return this.textures.length;
  }

  clear(): void {
    this.textures = [];
  }
}
