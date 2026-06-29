import { Shader } from "./Shader.js";

export class ShaderRegistry {
  private shaders = new Map<string, Shader>();

  register(shader: Shader): void {
    this.shaders.set(shader.id, shader);
  }

  unregister(shaderId: string): boolean {
    return this.shaders.delete(shaderId);
  }

  find(shaderId: string): Shader | undefined {
    return this.shaders.get(shaderId);
  }

  list(): Shader[] {
    return Array.from(this.shaders.values());
  }

  exists(shaderId: string): boolean {
    return this.shaders.has(shaderId);
  }

  clear(): void {
    this.shaders.clear();
  }
}
