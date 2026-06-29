import { Material } from "./Material.js";

export class MaterialInstance {
  private baseMaterial: Material;
  private overrides = new Map<string, unknown>();

  constructor(baseMaterial: Material) {
    this.baseMaterial = baseMaterial;
  }

  getBaseMaterial(): Material {
    return this.baseMaterial;
  }

  setOverride(key: string, value: unknown): void {
    this.overrides.set(key, value);
  }

  getOverride(key: string): unknown {
    return this.overrides.get(key);
  }

  getParameter(key: string): unknown {
    return this.overrides.get(key) ?? this.baseMaterial.parameters[key];
  }

  getTexture(key: string): string | undefined {
    const override = this.overrides.get(key);
    if (typeof override === "string") {
      return override;
    }
    return this.baseMaterial.textures[key];
  }

  clearOverrides(): void {
    this.overrides.clear();
  }

  hasOverrides(): boolean {
    return this.overrides.size > 0;
  }
}
