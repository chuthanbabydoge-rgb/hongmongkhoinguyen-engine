export interface MaterialParameter {
  name: string;
  type: "float" | "vector2" | "vector3" | "vector4" | "color" | "texture" | "int" | "bool";
  value: unknown;
  defaultValue: unknown;
  min?: number;
  max?: number;
  description?: string;
}

export class MaterialParameterManager {
  private parameters = new Map<string, MaterialParameter>();

  addParameter(parameter: MaterialParameter): void {
    this.parameters.set(parameter.name, parameter);
  }

  getParameter(name: string): MaterialParameter | undefined {
    return this.parameters.get(name);
  }

  listParameters(): MaterialParameter[] {
    return Array.from(this.parameters.values());
  }

  clear(): void {
    this.parameters.clear();
  }
}
