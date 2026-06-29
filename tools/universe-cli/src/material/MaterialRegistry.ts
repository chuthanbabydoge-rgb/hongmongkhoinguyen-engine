import { Material } from "./Material.js";

export class MaterialRegistry {
  private materials = new Map<string, Material>();

  register(material: Material): void {
    this.materials.set(material.id, material);
  }

  unregister(materialId: string): boolean {
    return this.materials.delete(materialId);
  }

  find(materialId: string): Material | undefined {
    return this.materials.get(materialId);
  }

  list(): Material[] {
    return Array.from(this.materials.values());
  }

  exists(materialId: string): boolean {
    return this.materials.has(materialId);
  }

  clear(): void {
    this.materials.clear();
  }
}
