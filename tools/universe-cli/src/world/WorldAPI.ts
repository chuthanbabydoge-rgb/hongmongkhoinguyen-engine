export interface WorldTemplate {
  name: string;
  description: string;
  settings: Record<string, unknown>;
}

export interface WorldGenerator {
  name: string;
  generate(config: Record<string, unknown>): unknown;
}

export interface WorldStreamingStrategy {
  name: string;
  stream(world: unknown, position: { x: number; y: number; z: number }): void;
}

export interface WorldPartitionStrategy {
  name: string;
  partition(world: unknown): unknown[];
}

export interface WeatherSystem {
  name: string;
  apply(world: unknown): void;
}

export interface TerrainSystem {
  name: string;
  generate(world: unknown): void;
}

export interface NavigationSystem {
  name: string;
  build(world: unknown): void;
}

export interface LODSystem {
  name: string;
  calculate(world: unknown, distance: number): string;
}

export interface WorldBuilder {
  name: string;
  build(config: Record<string, unknown>): Promise<unknown>;
}

export interface WorldValidator {
  name: string;
  validate(world: unknown): boolean;
}

export interface WorldSDK {
  registerTemplate(template: WorldTemplate): void;
  registerGenerator(generator: WorldGenerator): void;
  registerStreamingStrategy(strategy: WorldStreamingStrategy): void;
  registerPartitionStrategy(strategy: WorldPartitionStrategy): void;
  registerWeatherSystem(system: WeatherSystem): void;
  registerTerrainSystem(system: TerrainSystem): void;
  registerNavigationSystem(system: NavigationSystem): void;
  registerLODSystem(system: LODSystem): void;
  registerBuilder(builder: WorldBuilder): void;
  registerValidator(validator: WorldValidator): void;
  unregisterTemplate(name: string): void;
  unregisterGenerator(name: string): void;
  unregisterStreamingStrategy(name: string): void;
  unregisterPartitionStrategy(name: string): void;
  unregisterWeatherSystem(name: string): void;
  unregisterTerrainSystem(name: string): void;
  unregisterNavigationSystem(name: string): void;
  unregisterLODSystem(name: string): void;
  unregisterBuilder(name: string): void;
  unregisterValidator(name: string): void;
}

export class BaseWorldSDK implements WorldSDK {
  private templates = new Map<string, WorldTemplate>();
  private generators = new Map<string, WorldGenerator>();
  private streamingStrategies = new Map<string, WorldStreamingStrategy>();
  private partitionStrategies = new Map<string, WorldPartitionStrategy>();
  private weatherSystems = new Map<string, WeatherSystem>();
  private terrainSystems = new Map<string, TerrainSystem>();
  private navigationSystems = new Map<string, NavigationSystem>();
  private lodSystems = new Map<string, LODSystem>();
  private builders = new Map<string, WorldBuilder>();
  private validators = new Map<string, WorldValidator>();

  registerTemplate(template: WorldTemplate): void {
    this.templates.set(template.name, template);
  }

  registerGenerator(generator: WorldGenerator): void {
    this.generators.set(generator.name, generator);
  }

  registerStreamingStrategy(strategy: WorldStreamingStrategy): void {
    this.streamingStrategies.set(strategy.name, strategy);
  }

  registerPartitionStrategy(strategy: WorldPartitionStrategy): void {
    this.partitionStrategies.set(strategy.name, strategy);
  }

  registerWeatherSystem(system: WeatherSystem): void {
    this.weatherSystems.set(system.name, system);
  }

  registerTerrainSystem(system: TerrainSystem): void {
    this.terrainSystems.set(system.name, system);
  }

  registerNavigationSystem(system: NavigationSystem): void {
    this.navigationSystems.set(system.name, system);
  }

  registerLODSystem(system: LODSystem): void {
    this.lodSystems.set(system.name, system);
  }

  registerBuilder(builder: WorldBuilder): void {
    this.builders.set(builder.name, builder);
  }

  registerValidator(validator: WorldValidator): void {
    this.validators.set(validator.name, validator);
  }

  unregisterTemplate(name: string): void {
    this.templates.delete(name);
  }

  unregisterGenerator(name: string): void {
    this.generators.delete(name);
  }

  unregisterStreamingStrategy(name: string): void {
    this.streamingStrategies.delete(name);
  }

  unregisterPartitionStrategy(name: string): void {
    this.partitionStrategies.delete(name);
  }

  unregisterWeatherSystem(name: string): void {
    this.weatherSystems.delete(name);
  }

  unregisterTerrainSystem(name: string): void {
    this.terrainSystems.delete(name);
  }

  unregisterNavigationSystem(name: string): void {
    this.navigationSystems.delete(name);
  }

  unregisterLODSystem(name: string): void {
    this.lodSystems.delete(name);
  }

  unregisterBuilder(name: string): void {
    this.builders.delete(name);
  }

  unregisterValidator(name: string): void {
    this.validators.delete(name);
  }

  getTemplates(): WorldTemplate[] {
    return Array.from(this.templates.values());
  }

  getGenerators(): WorldGenerator[] {
    return Array.from(this.generators.values());
  }

  getStreamingStrategies(): WorldStreamingStrategy[] {
    return Array.from(this.streamingStrategies.values());
  }

  getPartitionStrategies(): WorldPartitionStrategy[] {
    return Array.from(this.partitionStrategies.values());
  }

  getWeatherSystems(): WeatherSystem[] {
    return Array.from(this.weatherSystems.values());
  }

  getTerrainSystems(): TerrainSystem[] {
    return Array.from(this.terrainSystems.values());
  }

  getNavigationSystems(): NavigationSystem[] {
    return Array.from(this.navigationSystems.values());
  }

  getLODSystems(): LODSystem[] {
    return Array.from(this.lodSystems.values());
  }

  getBuilders(): WorldBuilder[] {
    return Array.from(this.builders.values());
  }

  getValidators(): WorldValidator[] {
    return Array.from(this.validators.values());
  }
}
