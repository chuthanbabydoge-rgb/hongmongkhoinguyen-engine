import { Material } from "./Material.js";
import fs from "node:fs/promises";

export class MaterialSerializer {
  async serialize(material: Material, path: string): Promise<void> {
    const data = JSON.stringify(material, null, 2);
    await fs.writeFile(path, data, "utf-8");
  }

  async deserialize(path: string): Promise<Material | null> {
    try {
      const data = await fs.readFile(path, "utf-8");
      const material = JSON.parse(data) as Material;
      return material;
    } catch {
      return null;
    }
  }

  serializeToString(material: Material): string {
    return JSON.stringify(material, null, 2);
  }

  deserializeFromString(data: string): Material | null {
    try {
      return JSON.parse(data) as Material;
    } catch {
      return null;
    }
  }
}
