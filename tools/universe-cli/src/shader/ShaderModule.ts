export interface ShaderModule {
  id: string;
  name: string;
  source: string;
  language: string;
  included: boolean;
}

export class ShaderModuleManager {
  private modules = new Map<string, ShaderModule>();

  addModule(module: ShaderModule): void {
    this.modules.set(module.id, module);
  }

  getModule(id: string): ShaderModule | undefined {
    return this.modules.get(id);
  }

  listModules(): ShaderModule[] {
    return Array.from(this.modules.values());
  }

  clear(): void {
    this.modules.clear();
  }
}
