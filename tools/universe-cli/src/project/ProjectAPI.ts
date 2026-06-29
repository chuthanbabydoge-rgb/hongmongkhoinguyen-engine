export interface ProjectCommand {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface ProjectModule {
  name: string;
  enabled: boolean;
}

export interface ProjectGenerator {
  name: string;
  description: string;
  handler: (args: string[]) => Promise<void>;
}

export interface ProjectPipeline {
  name: string;
  description: string;
  handler: (input: unknown) => Promise<unknown>;
}

export interface ProjectAsset {
  name: string;
  type: string;
  path: string;
}

export interface ProjectService {
  name: string;
  instance: unknown;
}

export interface ProjectSDK {
  registerCommand(command: ProjectCommand): void;
  registerModule(module: ProjectModule): void;
  registerGenerator(generator: ProjectGenerator): void;
  registerPipeline(pipeline: ProjectPipeline): void;
  registerAsset(asset: ProjectAsset): void;
  registerService(service: ProjectService): void;
  unregisterCommand(name: string): void;
  unregisterModule(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterPipeline(name: string): void;
  unregisterAsset(name: string): void;
  unregisterService(name: string): void;
}

export class BaseProjectSDK implements ProjectSDK {
  private commands = new Map<string, ProjectCommand>();
  private modules = new Map<string, ProjectModule>();
  private generators = new Map<string, ProjectGenerator>();
  private pipelines = new Map<string, ProjectPipeline>();
  private assets = new Map<string, ProjectAsset>();
  private services = new Map<string, ProjectService>();

  registerCommand(command: ProjectCommand): void {
    this.commands.set(command.name, command);
  }

  registerModule(module: ProjectModule): void {
    this.modules.set(module.name, module);
  }

  registerGenerator(generator: ProjectGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerPipeline(pipeline: ProjectPipeline): void {
    this.pipelines.set(pipeline.name, pipeline);
  }

  registerAsset(asset: ProjectAsset): void {
    this.assets.set(asset.name, asset);
  }

  registerService(service: ProjectService): void {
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

  getCommands(): ProjectCommand[] {
    return Array.from(this.commands.values());
  }

  getModules(): ProjectModule[] {
    return Array.from(this.modules.values());
  }

  getGenerators(): ProjectGenerator[] {
    return Array.from(this.generators.values());
  }

  getPipelines(): ProjectPipeline[] {
    return Array.from(this.pipelines.values());
  }

  getAssets(): ProjectAsset[] {
    return Array.from(this.assets.values());
  }

  getServices(): ProjectService[] {
    return Array.from(this.services.values());
  }
}
