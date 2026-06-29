export interface RendererTemplate {
  name: string;
  description: string;
  defaultType: string;
}

export interface RendererGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface RendererBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface RendererValidatorInterface {
  name: string;
  validate(renderer: unknown): boolean;
}

export interface RendererSDK {
  registerTemplate(template: RendererTemplate): void;
  registerGenerator(generator: RendererGenerator): void;
  registerBuilder(builder: RendererBuilder): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterBuilder(name: string): void;
}

export class BaseRendererSDK implements RendererSDK {
  private templates = new Map<string, RendererTemplate>();
  private generators = new Map<string, RendererGenerator>();
  private builders = new Map<string, RendererBuilder>();

  registerTemplate(template: RendererTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: RendererGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerBuilder(builder: RendererBuilder): void {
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

  getTemplates(): RendererTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): RendererGenerator[] {
    return Array.from(this.generators.values());
  }

  getBuilders(): RendererBuilder[] {
    return Array.from(this.builders.values());
  }
}
