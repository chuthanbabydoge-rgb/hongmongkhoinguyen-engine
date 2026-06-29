export interface PropertyBlockItem {
  name: string;
  type: "float" | "vector2" | "vector3" | "vector4" | "color" | "texture" | "int" | "bool";
  value: unknown;
}

export class MaterialPropertyBlock {
  private properties = new Map<string, PropertyBlockItem>();

  setProperty(name: string, type: PropertyBlockItem["type"], value: unknown): void {
    this.properties.set(name, { name, type, value });
  }

  getProperty(name: string): PropertyBlockItem | undefined {
    return this.properties.get(name);
  }

  removeProperty(name: string): boolean {
    return this.properties.delete(name);
  }

  hasProperty(name: string): boolean {
    return this.properties.has(name);
  }

  getProperties(): PropertyBlockItem[] {
    return Array.from(this.properties.values());
  }

  clear(): void {
    this.properties.clear();
  }

  copy(): MaterialPropertyBlock {
    const block = new MaterialPropertyBlock();
    for (const property of this.properties.values()) {
      block.setProperty(property.name, property.type, property.value);
    }
    return block;
  }

  merge(other: MaterialPropertyBlock): void {
    for (const property of other.getProperties()) {
      this.setProperty(property.name, property.type, property.value);
    }
  }
}
