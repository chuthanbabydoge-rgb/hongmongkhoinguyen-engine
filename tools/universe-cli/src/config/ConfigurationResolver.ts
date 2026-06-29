import { ConfigurationData, ConfigScope } from "./Configuration.js";
import { ConfigurationRegistry } from "./ConfigurationRegistry.js";

export class ConfigurationResolver {
  constructor(private readonly registry: ConfigurationRegistry) {}

  resolve(key: string, scope?: ConfigScope): unknown {
    if (scope) {
      const registrations = this.registry.getByScope(scope);
      for (const registration of registrations) {
        if (key in registration.data) {
          return registration.data[key];
        }
      }
    }

    for (const registration of this.registry.getAll().values()) {
      if (key in registration.data) {
        return registration.data[key];
      }
    }

    return undefined;
  }

  resolveAll(scope?: ConfigScope): ConfigurationData {
    const merged: ConfigurationData = {};

    if (scope) {
      const registrations = this.registry.getByScope(scope);
      for (const registration of registrations) {
        Object.assign(merged, registration.data);
      }
    } else {
      for (const registration of this.registry.getAll().values()) {
        Object.assign(merged, registration.data);
      }
    }

    return merged;
  }

  resolveWithPrefix(prefix: string, scope?: ConfigScope): ConfigurationData {
    const all = this.resolveAll(scope);
    const result: ConfigurationData = {};

    for (const [key, value] of Object.entries(all)) {
      if (key.startsWith(prefix)) {
        const newKey = key.slice(prefix.length);
        result[newKey] = value;
      }
    }

    return result;
  }
}
