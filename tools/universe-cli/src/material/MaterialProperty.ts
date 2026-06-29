export interface MaterialProperty {
  name: string;
  value: unknown;
  type: string;
  animated: boolean;
}

export class MaterialPropertyManager {
  private properties = new Map<string, MaterialProperty>();

  setProperty(property: MaterialProperty): void {
    this.properties.set(property.name, property);
  }

  getProperty(name: string): MaterialProperty | undefined {
    return this.properties.get(name);
  }

  listProperties(): MaterialProperty[] {
    return Array.from(this.properties.values());
  }

  clear(): void {
    this.properties.clear();
  }
}
