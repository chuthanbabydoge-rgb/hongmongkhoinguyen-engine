import { Shader } from "./Shader.js";

export class ShaderLibrary {
  private shaders = new Map<string, Shader>();
  private categories = new Map<string, string[]>();

  register(shader: Shader, category: string = "default"): void {
    this.shaders.set(shader.id, shader);
    
    const categoryShaders = this.categories.get(category) ?? [];
    categoryShaders.push(shader.id);
    this.categories.set(category, categoryShaders);
  }

  unregister(shaderId: string): void {
    this.shaders.delete(shaderId);
    for (const [category, shaders] of this.categories.entries()) {
      const index = shaders.indexOf(shaderId);
      if (index !== -1) {
        shaders.splice(index, 1);
      }
    }
  }

  find(shaderId: string): Shader | undefined {
    return this.shaders.get(shaderId);
  }

  findByCategory(category: string): Shader[] {
    const shaderIds = this.categories.get(category) ?? [];
    const shaders: Shader[] = [];
    for (const id of shaderIds) {
      const shader = this.shaders.get(id);
      if (shader) {
        shaders.push(shader);
      }
    }
    return shaders;
  }

  listCategories(): string[] {
    return Array.from(this.categories.keys());
  }

  listAll(): Shader[] {
    return Array.from(this.shaders.values());
  }

  clear(): void {
    this.shaders.clear();
    this.categories.clear();
  }
}
