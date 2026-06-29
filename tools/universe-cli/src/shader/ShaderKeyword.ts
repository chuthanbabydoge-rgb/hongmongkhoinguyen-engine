export type KeywordType = "Static" | "Local" | "Global" | "MultiCompile" | "ShaderFeature";

export interface ShaderKeyword {
  name: string;
  type: KeywordType;
  defaultValue: boolean;
  description?: string;
}

export class ShaderKeywordManager {
  private keywords = new Map<string, ShaderKeyword>();

  addKeyword(keyword: ShaderKeyword): void {
    this.keywords.set(keyword.name, keyword);
  }

  getKeyword(name: string): ShaderKeyword | undefined {
    return this.keywords.get(name);
  }

  listKeywords(): ShaderKeyword[] {
    return Array.from(this.keywords.values());
  }

  listByType(type: KeywordType): ShaderKeyword[] {
    return Array.from(this.keywords.values()).filter(k => k.type === type);
  }

  clear(): void {
    this.keywords.clear();
  }
}
