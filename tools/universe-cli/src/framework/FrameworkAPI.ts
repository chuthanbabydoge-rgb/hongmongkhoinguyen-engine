export interface FrameworkCommand {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface FrameworkModule {
  name: string;
  enabled: boolean;
}

export interface FrameworkGenerator {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface FrameworkPipeline {
  name: string;
  description: string;
  handler: (input: unknown) => Promise<unknown>;
}

export interface FrameworkAsset {
  name: string;
  type: string;
  path: string;
}

export interface FrameworkService {
  name: string;
  instance: unknown;
}

export interface FrameworkPackage {
  name: string;
  version: string;
}

export interface FrameworkPlugin {
  name: string;
  enabled: boolean;
}

export interface FrameworkSDK {
  registerCommand(command: FrameworkCommand): void;
  registerTemplate(template: FrameworkTemplate): void;
  registerModule(module: FrameworkModule): void;
  registerGenerator(generator: FrameworkGenerator): void;
  registerPipeline(pipeline: FrameworkPipeline): void;
  registerAsset(asset: FrameworkAsset): void;
  registerService(service: FrameworkService): void;
  registerPackage(pkg: FrameworkPackage): void;
  registerPlugin(plugin: FrameworkPlugin): void;
  unregisterCommand(name: string): void;
  unregisterTemplate(name: string): void;
  unregisterModule(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterPipeline(name: string): void;
  unregisterAsset(name: string): void;
  unregisterService(name: string): void;
  unregisterPackage(name: string): void;
  unregisterPlugin(name: string): void;
}

export class BaseFrameworkSDK implements FrameworkSDK {
  private commands = new Map<string, FrameworkCommand>();
  private templates = new Map<string, FrameworkTemplate>();
  private modules = new Map<string, FrameworkModule>();
  private generators = new Map<string, FrameworkGenerator>();
  private pipelines = new Map<string, FrameworkPipeline>();
  private assets = new Map<string, FrameworkAsset>();
  private services = new Map<string, FrameworkService>();
  private packages = new Map<string, FrameworkPackage>();
  private plugins = new Map<string, FrameworkPlugin>();

  registerCommand(command: FrameworkCommand): void {
    this.commands.set(command.name, command);
  }

  registerTemplate(template: FrameworkTemplate): void {
    this.templates.set(template.name, template);
  }

  registerModule(module: FrameworkModule): void {
    this.modules.set(module.name, module);
  }

  registerGenerator(generator: FrameworkGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerPipeline(pipeline: FrameworkPipeline): void {
    this.pipelines.set(pipeline.name, pipeline);
  }

  registerAsset(asset: FrameworkAsset): void {
    this.assets.set(asset.name, asset);
  }

  registerService(service: FrameworkService): void {
    this.services.set(service.name, service);
  }

  registerPackage(pkg: FrameworkPackage): void {
    this.packages.set(pkg.name, pkg);
  }

  registerPlugin(plugin: FrameworkPlugin): void {
    this.plugins.set(plugin.name, plugin);
  }

  unregisterCommand(name: string): void {
    this.commands.delete(name);
  }

  unregisterTemplate(name: string): void {
    this.templates.delete(name);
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

  unregisterPackage(name: string): void {
    this.packages.delete(name);
  }

  unregisterPlugin(name: string): void {
    this.plugins.delete(name);
  }

  getCommands(): FrameworkCommand[] {
    return Array.from(this.commands.values());
  }

  getTemplates(): FrameworkTemplate[] {
    return Array.from(this.templates.values());
  }

  getModules(): FrameworkModule[] {
    return Array.from(this.modules.values());
  }

  getGenerators(): FrameworkGenerator[] {
    return Array.from(this.generators.values());
  }

  getPipelines(): FrameworkPipeline[] {
    return Array.from(this.pipelines.values());
  }

  getAssets(): FrameworkAsset[] {
    return Array.from(this.assets.values());
  }

  getServices(): FrameworkService[] {
    return Array.from(this.services.values());
  }

  getPackages(): FrameworkPackage[] {
    return Array.from(this.packages.values());
  }

  getPlugins(): FrameworkPlugin[] {
    return Array.from(this.plugins.values());
  }
}

export interface FrameworkTemplate {
  name: string;
  path: string;
  description?: string;
}
