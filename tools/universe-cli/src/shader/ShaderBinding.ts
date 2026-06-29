export type ResourceType = "Texture2D" | "Texture3D" | "TextureCube" | "TextureArray" | "Sampler" | "Uniform" | "UniformBuffer" | "StorageBuffer" | "StorageImage" | "PushConstant" | "AccelerationStructure";

export interface Binding {
  name: string;
  binding: number;
  set: number;
  type: ResourceType;
  stage: string[];
  count: number;
}

export class BindingManager {
  private bindings = new Map<string, Binding>();

  addBinding(binding: Binding): void {
    const key = `${binding.set}_${binding.binding}`;
    this.bindings.set(key, binding);
  }

  getBinding(set: number, binding: number): Binding | undefined {
    const key = `${set}_${binding}`;
    return this.bindings.get(key);
  }

  listBindings(): Binding[] {
    return Array.from(this.bindings.values());
  }

  listBySet(set: number): Binding[] {
    return Array.from(this.bindings.values()).filter(b => b.set === set);
  }

  clear(): void {
    this.bindings.clear();
  }
}
