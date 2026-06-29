import { Texture } from "./Texture.js";

export class TextureCube {
  private faces = new Map<string, Texture>();

  setFace(face: "positiveX" | "negativeX" | "positiveY" | "negativeY" | "positiveZ" | "negativeZ", texture: Texture): void {
    this.faces.set(face, texture);
  }

  getFace(face: string): Texture | undefined {
    return this.faces.get(face);
  }

  listFaces(): Texture[] {
    return Array.from(this.faces.values());
  }

  isComplete(): boolean {
    return this.faces.size === 6;
  }

  clear(): void {
    this.faces.clear();
  }
}
