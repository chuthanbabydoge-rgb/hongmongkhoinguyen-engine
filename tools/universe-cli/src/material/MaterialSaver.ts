import { Material } from "./Material.js";
import { MaterialSerializer } from "./MaterialSerializer.js";

export class MaterialSaver {
  async save(material: Material, path: string): Promise<boolean> {
    try {
      const serializer = new MaterialSerializer();
      await serializer.serialize(material, path);
      return true;
    } catch {
      return false;
    }
  }

  async saveMultiple(materials: Material[], basePath: string): Promise<boolean> {
    for (const material of materials) {
      const path = `${basePath}/${material.id}.json`;
      const saved = await this.save(material, path);
      if (!saved) {
        return false;
      }
    }
    return true;
  }
}
