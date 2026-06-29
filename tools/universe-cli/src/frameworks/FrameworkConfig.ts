export interface FrameworkConfig {
  id: string;
  enabled: boolean;
  settings: Record<string, unknown>;
  moduleOverrides: Record<string, boolean>;
  customPaths: Record<string, string>;
}

export class FrameworkConfigManager {
  private configs: Map<string, FrameworkConfig> = new Map();

  setConfig(config: FrameworkConfig): void {
    this.configs.set(config.id, config);
  }

  getConfig(frameworkId: string): FrameworkConfig | undefined {
    return this.configs.get(frameworkId);
  }

  removeConfig(frameworkId: string): void {
    this.configs.delete(frameworkId);
  }

  enableFramework(frameworkId: string): void {
    const config = this.configs.get(frameworkId);
    if (config) {
      config.enabled = true;
    } else {
      this.configs.set(frameworkId, {
        id: frameworkId,
        enabled: true,
        settings: {},
        moduleOverrides: {},
        customPaths: {}
      });
    }
  }

  disableFramework(frameworkId: string): void {
    const config = this.configs.get(frameworkId);
    if (config) {
      config.enabled = false;
    }
  }

  isFrameworkEnabled(frameworkId: string): boolean {
    const config = this.configs.get(frameworkId);
    return config?.enabled ?? true;
  }

  setModuleOverride(frameworkId: string, moduleId: string, enabled: boolean): void {
    let config = this.configs.get(frameworkId);
    if (!config) {
      config = {
        id: frameworkId,
        enabled: true,
        settings: {},
        moduleOverrides: {},
        customPaths: {}
      };
      this.configs.set(frameworkId, config);
    }
    config.moduleOverrides[moduleId] = enabled;
  }

  isModuleEnabled(frameworkId: string, moduleId: string): boolean {
    const config = this.configs.get(frameworkId);
    if (!config || !config.moduleOverrides[moduleId]) {
      return true;
    }
    return config.moduleOverrides[moduleId];
  }

  setSetting(frameworkId: string, key: string, value: unknown): void {
    let config = this.configs.get(frameworkId);
    if (!config) {
      config = {
        id: frameworkId,
        enabled: true,
        settings: {},
        moduleOverrides: {},
        customPaths: {}
      };
      this.configs.set(frameworkId, config);
    }
    config.settings[key] = value;
  }

  getSetting(frameworkId: string, key: string): unknown {
    const config = this.configs.get(frameworkId);
    return config?.settings[key];
  }

  setCustomPath(frameworkId: string, pathKey: string, pathValue: string): void {
    let config = this.configs.get(frameworkId);
    if (!config) {
      config = {
        id: frameworkId,
        enabled: true,
        settings: {},
        moduleOverrides: {},
        customPaths: {}
      };
      this.configs.set(frameworkId, config);
    }
    config.customPaths[pathKey] = pathValue;
  }

  getCustomPath(frameworkId: string, pathKey: string): string | undefined {
    const config = this.configs.get(frameworkId);
    return config?.customPaths[pathKey];
  }

  listConfigs(): FrameworkConfig[] {
    return Array.from(this.configs.values());
  }

  clear(): void {
    this.configs.clear();
  }
}
