export interface TextureTemplate {
  name: string;
  description: string;
  defaultType: string;
}

export interface TextureGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface TextureBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface TextureValidatorInterface {
  name: string;
  validate(texture: unknown): boolean;
}

export interface TextureSDK {
  registerTemplate(template: TextureTemplate): void;
  registerGenerator(generator: TextureGenerator): void;
  registerBuilder(builder: TextureBuilder): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterBuilder(name: string): void;
}

export class BaseTextureSDK implements TextureSDK {
  private templates = new Map<string, TextureTemplate>();
  private generators = new Map<string, TextureGenerator>();
  private builders = new Map<string, TextureBuilder>();

  registerTemplate(template: TextureTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: TextureGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerBuilder(builder: TextureBuilder): void {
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

  getTemplates(): TextureTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): TextureGenerator[] {
    return Array.from(this.generators.values());
  }

  getBuilders(): TextureBuilder[] {
    return Array.from(this.builders.values());
  }
}
