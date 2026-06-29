export interface ComponentTemplate {
  name: string;
  description: string;
  defaultData: Record<string, unknown>;
}

export interface ComponentGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface ComponentBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface ComponentSDK {
  registerTemplate(template: ComponentTemplate): void;
  registerGenerator(generator: ComponentGenerator): void;
  registerBuilder(builder: ComponentBuilder): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterBuilder(name: string): void;
}

export class BaseComponentSDK implements ComponentSDK {
  private templates = new Map<string, ComponentTemplate>();
  private generators = new Map<string, ComponentGenerator>();
  private builders = new Map<string, ComponentBuilder>();

  registerTemplate(template: ComponentTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: ComponentGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerBuilder(builder: ComponentBuilder): void {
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

  getTemplates(): ComponentTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): ComponentGenerator[] {
    return Array.from(this.generators.values());
  }

  getBuilders(): ComponentBuilder[] {
    return Array.from(this.builders.values());
  }
}
