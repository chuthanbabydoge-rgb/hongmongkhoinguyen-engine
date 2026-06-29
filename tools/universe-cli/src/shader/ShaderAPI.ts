export interface ShaderTemplate {
  name: string;
  description: string;
  defaultStage: string;
}

export interface ShaderGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface ShaderBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface ShaderValidatorInterface {
  name: string;
  validate(shader: unknown): boolean;
}

export interface ShaderSDK {
  registerTemplate(template: ShaderTemplate): void;
  registerGenerator(generator: ShaderGenerator): void;
  registerBuilder(builder: ShaderBuilder): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterBuilder(name: string): void;
}

export class BaseShaderSDK implements ShaderSDK {
  private templates = new Map<string, ShaderTemplate>();
  private generators = new Map<string, ShaderGenerator>();
  private builders = new Map<string, ShaderBuilder>();

  registerTemplate(template: ShaderTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: ShaderGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerBuilder(builder: ShaderBuilder): void {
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

  getTemplates(): ShaderTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): ShaderGenerator[] {
    return Array.from(this.generators.values());
  }

  getBuilders(): ShaderBuilder[] {
    return Array.from(this.builders.values());
  }
}
