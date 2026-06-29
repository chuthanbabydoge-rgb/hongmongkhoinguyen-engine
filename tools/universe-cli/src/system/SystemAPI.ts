export interface SystemTemplate {
  name: string;
  description: string;
  priority: number;
}

export interface SystemGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface SystemBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface SystemSDK {
  registerTemplate(template: SystemTemplate): void;
  registerGenerator(generator: SystemGenerator): void;
  registerBuilder(builder: SystemBuilder): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterBuilder(name: string): void;
}

export class BaseSystemSDK implements SystemSDK {
  private templates = new Map<string, SystemTemplate>();
  private generators = new Map<string, SystemGenerator>();
  private builders = new Map<string, SystemBuilder>();

  registerTemplate(template: SystemTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: SystemGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerBuilder(builder: SystemBuilder): void {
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

  getTemplates(): SystemTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): SystemGenerator[] {
    return Array.from(this.generators.values());
  }

  getBuilders(): SystemBuilder[] {
    return Array.from(this.builders.values());
  }
}
