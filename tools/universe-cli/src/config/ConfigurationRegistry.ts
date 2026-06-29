import { ConfigurationData, ConfigScope } from "./Configuration.js";
import { ConfigurationSchema } from "./ConfigurationSchema.js";

export interface ConfigurationRegistration {
  scope: ConfigScope;
  data: ConfigurationData;
  schema?: ConfigurationSchema;
  source: string;
}

export class ConfigurationRegistry {
  private readonly registrations = new Map<string, ConfigurationRegistration>();

  register(key: string, registration: ConfigurationRegistration): void {
    this.registrations.set(key, registration);
  }

  get(key: string): ConfigurationRegistration | undefined {
    return this.registrations.get(key);
  }

  remove(key: string): boolean {
    return this.registrations.delete(key);
  }

  has(key: string): boolean {
    return this.registrations.has(key);
  }

  getAll(): Map<string, ConfigurationRegistration> {
    return new Map(this.registrations);
  }

  clear(): void {
    this.registrations.clear();
  }

  getByScope(scope: ConfigScope): ConfigurationRegistration[] {
    return Array.from(this.registrations.values()).filter((reg) => reg.scope === scope);
  }
}
