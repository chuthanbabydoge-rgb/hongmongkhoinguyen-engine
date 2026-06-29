import { Material } from "./Material.js";

export class MaterialLibrary {
  private materials = new Map<string, Material>();
  private categories = new Map<string, string[]>();

  addMaterial(material: Material, category: string = "default"): void {
    this.materials.set(material.id, material);
    
    const categoryMaterials = this.categories.get(category) ?? [];
    categoryMaterials.push(material.id);
    this.categories.set(category, categoryMaterials);
  }

  removeMaterial(materialId: string): void {
    this.materials.delete(materialId);
    for (const [category, materials] of this.categories.entries()) {
      const index = materials.indexOf(materialId);
      if (index !== -1) {
        materials.splice(index, 1);
      }
    }
  }

  getMaterial(materialId: string): Material | undefined {
    return this.materials.get(materialId);
  }

  getMaterialsByCategory(category: string): Material[] {
    const materialIds = this.categories.get(category) ?? [];
    const materials: Material[] = [];
    for (const id of materialIds) {
      const material = this.materials.get(id);
      if (material) {
        materials.push(material);
      }
    }
    return materials;
  }

  listCategories(): string[] {
    return Array.from(this.categories.keys());
  }

  listAllMaterials(): Material[] {
    return Array.from(this.materials.values());
  }

  clear(): void {
    this.materials.clear();
    this.categories.clear();
  }
}
