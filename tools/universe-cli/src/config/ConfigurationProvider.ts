import { ConfigurationData, ConfigScope, Environment } from "./Configuration.js";
import { ConfigurationSchema } from "./ConfigurationSchema.js";

export interface ConfigurationProvider {
  getScope(): ConfigScope;
  load(): ConfigurationData;
  get(key: string): unknown;
  set(key: string, value: unknown): void;
  has(key: string): boolean;
  remove(key: string): void;
  validate(schema: ConfigurationSchema): boolean;
}

export abstract class BaseConfigurationProvider implements ConfigurationProvider {
  protected data: ConfigurationData = {};
  protected schema?: ConfigurationSchema;

  constructor(
    protected readonly scope: ConfigScope,
    protected readonly environment?: Environment
  ) {}

  getScope(): ConfigScope {
    return this.scope;
  }

  abstract load(): ConfigurationData;

  get(key: string): unknown {
    return this.data[key];
  }

  set(key: string, value: unknown): void {
    this.data[key] = value;
  }

  has(key: string): boolean {
    return key in this.data;
  }

  remove(key: string): void {
    delete this.data[key];
  }

  validate(schema: ConfigurationSchema): boolean {
    this.schema = schema;
    const { ConfigurationValidator } = require("./ConfigurationValidator.js");
    const validator = new ConfigurationValidator();
    const result = validator.validate(this.data, schema);
    return result.valid;
  }

  getData(): ConfigurationData {
    return { ...this.data };
  }

  setData(data: ConfigurationData): void {
    this.data = { ...data };
  }
}
