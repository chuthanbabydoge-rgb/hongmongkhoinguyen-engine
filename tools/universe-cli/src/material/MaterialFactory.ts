import { Material, MaterialType, createMaterialId } from "./Material.js";

export class MaterialFactory {
  create(name: string, type: MaterialType): Material {
    return {
      id: createMaterialId(),
      name,
      type,
      shader: this.getDefaultShader(type),
      parameters: this.getDefaultParameters(type),
      textures: {},
      enabled: true,
      doubleSided: false,
      transparent: type === "Transparent" || type === "Water" || type === "UI"
    };
  }

  clone(material: Material): Material {
    return {
      ...material,
      id: createMaterialId(),
      parameters: { ...material.parameters },
      textures: { ...material.textures }
    };
  }

  destroy(material: Material): void {
    // Cleanup if needed
  }

  public getDefaultShader(type: MaterialType): string {
    switch (type) {
      case "PBR":
        return "StandardPBR";
      case "Unlit":
        return "Unlit";
      case "Toon":
        return "Toon";
      case "Transparent":
        return "Transparent";
      default:
        return "Standard";
    }
  }

  private getDefaultParameters(type: MaterialType): Record<string, unknown> {
    const base = {
      baseColor: [1, 1, 1, 1],
      metallic: 0,
      roughness: 0.5,
      smoothness: 0.5,
      specular: [1, 1, 1],
      emission: [0, 0, 0],
      normalScale: 1,
      occlusion: 1,
      alpha: 1,
      cutoff: 0.5,
      tiling: [1, 1],
      offset: [0, 0]
    };

    if (type === "Unlit") {
      return { ...base, color: [1, 1, 1, 1] };
    }

    return base;
  }
}
