import { Shader } from "./Shader.js";

export interface ReflectionData {
  inputs: AttributeInfo[];
  outputs: AttributeInfo[];
  uniforms: UniformInfo[];
  buffers: BufferInfo[];
  textures: TextureInfo[];
  samplers: SamplerInfo[];
  bindings: BindingInfo[];
  descriptorSets: DescriptorSetInfo[];
  pushConstants: PushConstantInfo[];
  workgroupSize: [number, number, number];
}

export interface AttributeInfo {
  name: string;
  location: number;
  format: string;
  semantic?: string;
}

export interface UniformInfo {
  name: string;
  type: string;
  location: number;
  size: number;
  arraySize: number;
}

export interface BufferInfo {
  name: string;
  binding: number;
  set: number;
  size: number;
  type: string;
}

export interface TextureInfo {
  name: string;
  binding: number;
  set: number;
  type: string;
  dimension: string;
}

export interface SamplerInfo {
  name: string;
  binding: number;
  set: number;
  type: string;
}

export interface BindingInfo {
  binding: number;
  set: number;
  type: string;
  name: string;
}

export interface DescriptorSetInfo {
  set: number;
  bindings: BindingInfo[];
}

export interface PushConstantInfo {
  name: string;
  offset: number;
  size: number;
  stages: string[];
}

export class ShaderReflection {
  private reflectionData = new Map<string, ReflectionData>();

  reflect(shader: Shader): boolean {
    try {
      // Placeholder for actual reflection
      const data: ReflectionData = {
        inputs: [],
        outputs: [],
        uniforms: [],
        buffers: [],
        textures: [],
        samplers: [],
        bindings: [],
        descriptorSets: [],
        pushConstants: [],
        workgroupSize: [0, 0, 0]
      };
      this.reflectionData.set(shader.id, data);
      return true;
    } catch {
      return false;
    }
  }

  getReflection(shaderId: string): ReflectionData | undefined {
    return this.reflectionData.get(shaderId);
  }

  getInputAttributes(shaderId: string): AttributeInfo[] {
    return this.reflectionData.get(shaderId)?.inputs ?? [];
  }

  getOutputAttributes(shaderId: string): AttributeInfo[] {
    return this.reflectionData.get(shaderId)?.outputs ?? [];
  }

  getUniforms(shaderId: string): UniformInfo[] {
    return this.reflectionData.get(shaderId)?.uniforms ?? [];
  }

  getBindings(shaderId: string): BindingInfo[] {
    return this.reflectionData.get(shaderId)?.bindings ?? [];
  }

  getDescriptorSets(shaderId: string): DescriptorSetInfo[] {
    return this.reflectionData.get(shaderId)?.descriptorSets ?? [];
  }

  clear(): void {
    this.reflectionData.clear();
  }
}
