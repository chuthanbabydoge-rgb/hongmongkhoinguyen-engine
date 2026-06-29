import { Shader } from "./Shader.js";

export class ShaderLoader {
  async load(path: string): Promise<Shader | null> {
    try {
      // Placeholder for actual shader loading
      return null;
    } catch {
      return null;
    }
  }

  async loadMultiple(paths: string[]): Promise<Shader[]> {
    const shaders: Shader[] = [];
    for (const path of paths) {
      const shader = await this.load(path);
      if (shader) {
        shaders.push(shader);
      }
    }
    return shaders;
  }
}
