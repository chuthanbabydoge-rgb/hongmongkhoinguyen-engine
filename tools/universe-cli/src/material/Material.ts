export type MaterialType =
  | "Lit"
  | "Unlit"
  | "PBR"
  | "Phong"
  | "Blinn"
  | "Toon"
  | "Transparent"
  | "Masked"
  | "Terrain"
  | "Water"
  | "Skybox"
  | "UI"
  | "Particle"
  | "PostProcess"
  | "Custom";

export interface PBRMaterial {
  baseColor: [number, number, number, number];
  metallic: number;
  roughness: number;
  normal?: string;
  emissive?: [number, number, number];
  occlusion?: number;
}

export interface Material {
  id: string;
  name: string;
  type: MaterialType;
  shader: string;
  parameters: Record<string, unknown>;
  textures: Record<string, string>;
  pbr?: PBRMaterial;
  enabled: boolean;
  doubleSided: boolean;
  transparent: boolean;
  batchingKey?: string;
}

export function createMaterialId(): string {
  return `material_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

export function generateBatchingKey(material: Material): string {
  const parts = [
    material.shader,
    material.type,
    material.transparent ? "trans" : "opaque",
    material.doubleSided ? "double" : "single"
  ];
  
  const textureKeys = Object.keys(material.textures).sort();
  for (const key of textureKeys) {
    parts.push(`${key}:${material.textures[key]}`);
  }
  
  const paramKeys = Object.keys(material.parameters).sort();
  for (const key of paramKeys) {
    parts.push(`${key}:${String(material.parameters[key])}`);
  }
  
  return parts.join("|");
}

export function createPBRMaterial(
  name: string,
  shader: string,
  baseColor: [number, number, number, number] = [1, 1, 1, 1],
  metallic: number = 0,
  roughness: number = 0.5
): Material {
  const material: Material = {
    id: createMaterialId(),
    name,
    type: "PBR",
    shader,
    parameters: {},
    textures: {},
    pbr: {
      baseColor,
      metallic,
      roughness
    },
    enabled: true,
    doubleSided: false,
    transparent: baseColor[3] < 1
  };
  material.batchingKey = generateBatchingKey(material);
  return material;
}
