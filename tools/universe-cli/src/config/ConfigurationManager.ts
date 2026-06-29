import { ConfigurationData, ConfigScope, Environment, ConfigurationOptions } from "./Configuration.js";
import { ConfigurationSchema, ValidationResult } from "./ConfigurationSchema.js";
import { ConfigurationRegistry, ConfigurationRegistration } from "./ConfigurationRegistry.js";
import { ConfigurationLoader } from "./ConfigurationLoader.js";
import { ConfigurationValidator } from "./ConfigurationValidator.js";
import { ConfigurationResolver } from "./ConfigurationResolver.js";
import { BaseConfigurationProvider, ConfigurationProvider } from "./ConfigurationProvider.js";
import { EventManager } from "../events/EventManager.js";
import { EnvironmentManager } from "./Environment.js";

export const ConfigEvents = {
  ConfigurationLoaded: "configuration.loaded",
  ConfigurationChanged: "configuration.changed",
  ConfigurationReloaded: "configuration.reloaded",
  ConfigurationValidated: "configuration.validated"
} as const;

export class ConfigurationManager {
  private static instance: ConfigurationManager;
  readonly registry = new ConfigurationRegistry();
  readonly loader = new ConfigurationLoader();
  readonly validator = new ConfigurationValidator();
  readonly resolver = new ConfigurationResolver(this.registry);
  private providers = new Map<string, ConfigurationProvider>();

  static getInstance(): ConfigurationManager {
    if (!ConfigurationManager.instance) {
      ConfigurationManager.instance = new ConfigurationManager();
    }
    return ConfigurationManager.instance;
  }

  static reset(): void {
    ConfigurationManager.instance = new ConfigurationManager();
  }

  load(options: ConfigurationOptions): void {
    const data = this.loader.loadConfigFiles(options.root ?? process.cwd(), options.scope, options.environment);
    const registration: ConfigurationRegistration = {
      scope: options.scope,
      data,
      source: options.root ?? process.cwd()
    };
    this.registry.register(options.scope, registration);
    EventManager.getInstance().emit(ConfigEvents.ConfigurationLoaded, { scope: options.scope }, "ConfigurationManager");
  }

  reload(scope: ConfigScope): void {
    const registration = this.registry.get(scope);
    if (registration) {
      const data = this.loader.loadConfigFiles(registration.source, scope);
      registration.data = data;
      EventManager.getInstance().emit(ConfigEvents.ConfigurationReloaded, { scope }, "ConfigurationManager");
    }
  }

  save(scope: ConfigScope, filePath: string): void {
    const registration = this.registry.get(scope);
    if (registration) {
      this.loader.saveJson(filePath, registration.data);
    }
  }

  get(key: string, scope?: ConfigScope): unknown {
    return this.resolver.resolve(key, scope);
  }

  set(key: string, value: unknown, scope: ConfigScope): void {
    const registration = this.registry.get(scope);
    if (registration) {
      registration.data[key] = value;
      EventManager.getInstance().emit(ConfigEvents.ConfigurationChanged, { key, scope }, "ConfigurationManager");
    }
  }

  has(key: string, scope?: ConfigScope): boolean {
    return this.resolver.resolve(key, scope) !== undefined;
  }

  remove(key: string, scope: ConfigScope): void {
    const registration = this.registry.get(scope);
    if (registration && key in registration.data) {
      delete registration.data[key];
      EventManager.getInstance().emit(ConfigEvents.ConfigurationChanged, { key, scope }, "ConfigurationManager");
    }
  }

  validate(scope: ConfigScope, schema: ConfigurationSchema): ValidationResult {
    const registration = this.registry.get(scope);
    if (!registration) {
      return { valid: false, errors: [`No configuration found for scope: ${scope}`] };
    }

    const result = this.validator.validate(registration.data, schema);
    EventManager.getInstance().emit(ConfigEvents.ConfigurationValidated, { scope, valid: result.valid }, "ConfigurationManager");
    return result;
  }

  merge(sourceScope: ConfigScope, targetScope: ConfigScope): void {
    const source = this.registry.get(sourceScope);
    const target = this.registry.get(targetScope);

    if (source && target) {
      Object.assign(target.data, source.data);
    }
  }

  registerProvider(key: string, provider: ConfigurationProvider): void {
    this.providers.set(key, provider);
  }

  getProvider(key: string): ConfigurationProvider | undefined {
    return this.providers.get(key);
  }

  list(scope?: ConfigScope): ConfigurationData {
    return this.resolver.resolveAll(scope);
  }

  setEnvironment(env: Environment): void {
    EnvironmentManager.getInstance().setEnvironment(env);
  }

  getEnvironment(): Environment {
    return EnvironmentManager.getInstance().getEnvironment();
  }
}
