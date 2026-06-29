export type UniformType = "bool" | "int" | "uint" | "float" | "double" | "vec2" | "vec3" | "vec4" | "ivec2" | "ivec3" | "ivec4" | "mat3" | "mat4" | "array" | "struct";

export interface ShaderUniform {
  name: string;
  type: UniformType;
  location: number;
  size: number;
  arraySize: number;
  value: unknown;
}

export class ShaderUniformManager {
  private uniforms = new Map<string, ShaderUniform>();

  addUniform(uniform: ShaderUniform): void {
    this.uniforms.set(uniform.name, uniform);
  }

  getUniform(name: string): ShaderUniform | undefined {
    return this.uniforms.get(name);
  }

  setUniform(name: string, value: unknown): void {
    const uniform = this.uniforms.get(name);
    if (uniform) {
      uniform.value = value;
    }
  }

  listUniforms(): ShaderUniform[] {
    return Array.from(this.uniforms.values());
  }

  clear(): void {
    this.uniforms.clear();
  }
}
