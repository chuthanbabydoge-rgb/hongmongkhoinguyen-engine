import { Material } from "./Material.js";
import { MaterialSerializer } from "./MaterialSerializer.js";

export class MaterialLoader {
  async load(path: string): Promise<Material | null> {
    try {
      const serializer = new MaterialSerializer();
      const data = await serializer.deserialize(path);
      return data;
    } catch {
      return null;
    }
  }

  async loadMultiple(paths: string[]): Promise<Material[]> {
    const materials: Material[] = [];
    for (const path of paths) {
      const material = await this.load(path);
      if (material) {
        materials.push(material);
      }
    }
    return materials;
  }
}
