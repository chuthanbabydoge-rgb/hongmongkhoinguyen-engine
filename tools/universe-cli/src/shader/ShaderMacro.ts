export type MacroType = "Define" | "IfDef" | "IfNDef" | "Elif" | "Else" | "EndIf" | "Include" | "Pragma";

export interface ShaderMacro {
  name: string;
  type: MacroType;
  value?: string;
  condition?: string;
}

export class ShaderMacroManager {
  private macros = new Map<string, ShaderMacro>();

  addMacro(macro: ShaderMacro): void {
    this.macros.set(macro.name, macro);
  }

  getMacro(name: string): ShaderMacro | undefined {
    return this.macros.get(name);
  }

  listMacros(): ShaderMacro[] {
    return Array.from(this.macros.values());
  }

  listByType(type: MacroType): ShaderMacro[] {
    return Array.from(this.macros.values()).filter(m => m.type === type);
  }

  clear(): void {
    this.macros.clear();
  }
}
