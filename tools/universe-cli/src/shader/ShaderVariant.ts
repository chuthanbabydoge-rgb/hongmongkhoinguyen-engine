export interface ShaderVariant {
  id: string;
  shaderId: string;
  keywords: string[];
  macros: Record<string, string>;
  compiled: boolean;
  binary: string;
}

export class ShaderVariantManager {
  private variants = new Map<string, ShaderVariant>();

  create(shaderId: string, keywords: string[], macros: Record<string, string>): ShaderVariant {
    const id = this.generateVariantId(shaderId, keywords);
    const variant: ShaderVariant = {
      id,
      shaderId,
      keywords,
      macros,
      compiled: false,
      binary: ""
    };
    this.variants.set(id, variant);
    return variant;
  }

  compile(variantId: string): boolean {
    const variant = this.variants.get(variantId);
    if (variant) {
      variant.compiled = true;
      return true;
    }
    return false;
  }

  strip(variantId: string): boolean {
    return this.variants.delete(variantId);
  }

  load(variantId: string): ShaderVariant | undefined {
    return this.variants.get(variantId);
  }

  unload(variantId: string): boolean {
    return this.variants.delete(variantId);
  }

  listVariants(shaderId: string): ShaderVariant[] {
    return Array.from(this.variants.values()).filter(v => v.shaderId === shaderId);
  }

  listAll(): ShaderVariant[] {
    return Array.from(this.variants.values());
  }

  clear(): void {
    this.variants.clear();
  }

  private generateVariantId(shaderId: string, keywords: string[]): string {
    const keywordStr = keywords.sort().join("_");
    return `${shaderId}_variant_${keywordStr}`;
  }
}
