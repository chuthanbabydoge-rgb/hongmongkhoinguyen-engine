export interface TemplateCommand {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface TemplateModule {
  name: string;
  enabled: boolean;
}

export interface TemplateGenerator {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface TemplatePipeline {
  name: string;
  description: string;
  handler: (input: unknown) => Promise<unknown>;
}

export interface TemplateAsset {
  name: string;
  type: string;
  path: string;
}

export interface TemplateService {
  name: string;
  instance: unknown;
}

export interface TemplateSDK {
  registerCommand(command: TemplateCommand): void;
  registerModule(module: TemplateModule): void;
  registerGenerator(generator: TemplateGenerator): void;
  registerPipeline(pipeline: TemplatePipeline): void;
  registerAsset(asset: TemplateAsset): void;
  registerService(service: TemplateService): void;
  unregisterCommand(name: string): void;
  unregisterModule(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterPipeline(name: string): void;
  unregisterAsset(name: string): void;
  unregisterService(name: string): void;
}

export class BaseTemplateSDK implements TemplateSDK {
  private commands = new Map<string, TemplateCommand>();
  private modules = new Map<string, TemplateModule>();
  private generators = new Map<string, TemplateGenerator>();
  private pipelines = new Map<string, TemplatePipeline>();
  private assets = new Map<string, TemplateAsset>();
  private services = new Map<string, TemplateService>();

  registerCommand(command: TemplateCommand): void {
    this.commands.set(command.name, command);
  }

  registerModule(module: TemplateModule): void {
    this.modules.set(module.name, module);
  }

  registerGenerator(generator: TemplateGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerPipeline(pipeline: TemplatePipeline): void {
    this.pipelines.set(pipeline.name, pipeline);
  }

  registerAsset(asset: TemplateAsset): void {
    this.assets.set(asset.name, asset);
  }

  registerService(service: TemplateService): void {
    this.services.set(service.name, service);
  }

  unregisterCommand(name: string): void {
    this.commands.delete(name);
  }

  unregisterModule(name: string): void {
    this.modules.delete(name);
  }

  unregisterGenerator(name: string): void {
    this.generators.delete(name);
  }

  unregisterPipeline(name: string): void {
    this.pipelines.delete(name);
  }

  unregisterAsset(name: string): void {
    this.assets.delete(name);
  }

  unregisterService(name: string): void {
    this.services.delete(name);
  }

  getCommands(): TemplateCommand[] {
    return Array.from(this.commands.values());
  }

  getModules(): TemplateModule[] {
    return Array.from(this.modules.values());
  }

  getGenerators(): TemplateGenerator[] {
    return Array.from(this.generators.values());
  }

  getPipelines(): TemplatePipeline[] {
    return Array.from(this.pipelines.values());
  }

  getAssets(): TemplateAsset[] {
    return Array.from(this.assets.values());
  }

  getServices(): TemplateService[] {
    return Array.from(this.services.values());
  }
}
