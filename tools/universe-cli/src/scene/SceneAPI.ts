export interface SceneTemplate {
  name: string;
  description: string;
  settings: Record<string, unknown>;
}

export interface SceneGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface SceneImporter {
  name: string;
  supportedExtensions: string[];
  import(filePath: string): Promise<unknown>;
}

export interface SceneExporter {
  name: string;
  supportedFormats: string[];
  export(scene: unknown, outputPath: string): Promise<void>;
}

export interface SceneBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface SceneValidator {
  name: string;
  validate(scene: unknown): boolean;
}

export interface SceneSDK {
  registerTemplate(template: SceneTemplate): void;
  registerGenerator(generator: SceneGenerator): void;
  registerImporter(importer: SceneImporter): void;
  registerExporter(exporter: SceneExporter): void;
  registerBuilder(builder: SceneBuilder): void;
  registerValidator(validator: SceneValidator): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterImporter(name: string): void;
  unregisterExporter(name: string): void;
  unregisterBuilder(name: string): void;
  unregisterValidator(name: string): void;
}

export class BaseSceneSDK implements SceneSDK {
  private templates = new Map<string, SceneTemplate>();
  private generators = new Map<string, SceneGenerator>();
  private importers = new Map<string, SceneImporter>();
  private exporters = new Map<string, SceneExporter>();
  private builders = new Map<string, SceneBuilder>();
  private validators = new Map<string, SceneValidator>();

  registerTemplate(template: SceneTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: SceneGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerImporter(importer: SceneImporter): void {
    this.importers.set(importer.name, importer);
  }

  registerExporter(exporter: SceneExporter): void {
    this.exporters.set(exporter.name, exporter);
  }

  registerBuilder(builder: SceneBuilder): void {
    this.builders.set(builder.name, builder);
  }

  registerValidator(validator: SceneValidator): void {
    this.validators.set(validator.name, validator);
  }

  unregisterTemplate(name: string): void {
    this.templates.delete(name);
  }

  unregisterGenerator(name: string): void {
    this.generators.delete(name);
  }

  unregisterImporter(name: string): void {
    this.importers.delete(name);
  }

  unregisterExporter(name: string): void {
    this.exporters.delete(name);
  }

  unregisterBuilder(name: string): void {
    this.builders.delete(name);
  }

  unregisterValidator(name: string): void {
    this.validators.delete(name);
  }

  getTemplates(): SceneTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): SceneGenerator[] {
    return Array.from(this.generators.values());
  }

  getImporters(): SceneImporter[] {
    return Array.from(this.importers.values());
  }

  getExporters(): SceneExporter[] {
    return Array.from(this.exporters.values());
  }

  getBuilders(): SceneBuilder[] {
    return Array.from(this.builders.values());
  }

  getValidators(): SceneValidator[] {
    return Array.from(this.validators.values());
  }
}
