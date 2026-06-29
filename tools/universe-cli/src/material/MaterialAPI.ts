export interface MaterialTemplate {
  name: string;
  description: string;
  defaultType: string;
}

export interface MaterialGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface MaterialBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface MaterialValidatorInterface {
  name: string;
  validate(material: unknown): boolean;
}

export interface MaterialSDK {
  registerTemplate(template: MaterialTemplate): void;
  registerGenerator(generator: MaterialGenerator): void;
  registerBuilder(builder: MaterialBuilder): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterBuilder(name: string): void;
}

export class BaseMaterialSDK implements MaterialSDK {
  private templates = new Map<string, MaterialTemplate>();
  private generators = new Map<string, MaterialGenerator>();
  private builders = new Map<string, MaterialBuilder>();

  registerTemplate(template: MaterialTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: MaterialGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerBuilder(builder: MaterialBuilder): void {
    this.builders.set(builder.name, builder);
  }

  unregisterTemplate(name: string): void {
    this.templates.delete(name);
  }

  unregisterGenerator(name: string): void {
    this.generators.delete(name);
  }

  unregisterBuilder(name: string): void {
    this.builders.delete(name);
  }

  getTemplates(): MaterialTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): MaterialGenerator[] {
    return Array.from(this.generators.values());
  }

  getBuilders(): MaterialBuilder[] {
    return Array.from(this.builders.values());
  }
}
