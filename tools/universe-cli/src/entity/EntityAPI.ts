export interface EntityTemplate {
  name: string;
  description: string;
  components: string[];
}

export interface EntityGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface EntityComponentType {
  name: string;
  create(): unknown;
}

export interface EntityBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface EntityValidator {
  name: string;
  validate(entity: unknown): boolean;
}

export interface EntitySDK {
  registerTemplate(template: EntityTemplate): void;
  registerGenerator(generator: EntityGenerator): void;
  registerComponentType(componentType: EntityComponentType): void;
  registerBuilder(builder: EntityBuilder): void;
  registerValidator(validator: EntityValidator): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterComponentType(name: string): void;
  unregisterBuilder(name: string): void;
  unregisterValidator(name: string): void;
}

export class BaseEntitySDK implements EntitySDK {
  private templates = new Map<string, EntityTemplate>();
  private generators = new Map<string, EntityGenerator>();
  private componentTypes = new Map<string, EntityComponentType>();
  private builders = new Map<string, EntityBuilder>();
  private validators = new Map<string, EntityValidator>();

  registerTemplate(template: EntityTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: EntityGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerComponentType(componentType: EntityComponentType): void {
    this.componentTypes.set(componentType.name, componentType);
  }

  registerBuilder(builder: EntityBuilder): void {
    this.builders.set(builder.name, builder);
  }

  registerValidator(validator: EntityValidator): void {
    this.validators.set(validator.name, validator);
  }

  unregisterTemplate(name: string): void {
    this.templates.delete(name);
  }

  unregisterGenerator(name: string): void {
    this.generators.delete(name);
  }

  unregisterComponentType(name: string): void {
    this.componentTypes.delete(name);
  }

  unregisterBuilder(name: string): void {
    this.builders.delete(name);
  }

  unregisterValidator(name: string): void {
    this.validators.delete(name);
  }

  getTemplates(): EntityTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): EntityGenerator[] {
    return Array.from(this.generators.values());
  }

  getComponentTypes(): EntityComponentType[] {
    return Array.from(this.componentTypes.values());
  }

  getBuilders(): EntityBuilder[] {
    return Array.from(this.builders.values());
  }

  getValidators(): EntityValidator[] {
    return Array.from(this.validators.values());
  }
}
