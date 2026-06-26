import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { logger } from "../utils/logger.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, "../../../../");

export interface PluginInfo {
  name: string;
  path: string;
  valid: boolean;
  reason?: string;
  files: string[];
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  plugins: PluginInfo[];
}

export class HongMongKhoiNguyenRegistry {
  private pluginRoot = path.join(repoRoot, "plugins");
  private plugins: PluginInfo[] = [];

  constructor() {
    this.loadPlugins();
  }

  get root(): string {
    return repoRoot;
  }

  get pluginsDirectory(): string {
    return this.pluginRoot;
  }

  loadPlugins(): PluginInfo[] {
    this.plugins = this.discoverPlugins();
    return this.plugins;
  }

  discoverPlugins(): PluginInfo[] {
    if (!fs.existsSync(this.pluginRoot)) {
      return [];
    }

    return fs
      .readdirSync(this.pluginRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
      .map((entry) => {
        const pluginPath = path.join(this.pluginRoot, entry.name);
        return this.buildPluginInfo(entry.name, pluginPath);
      });
  }

  private buildPluginInfo(name: string, pluginPath: string): PluginInfo {
    const srcPath = path.join(pluginPath, "src");
    const hasSrc = fs.existsSync(srcPath) && fs.statSync(srcPath).isDirectory();
    const files = hasSrc
      ? fs
          .readdirSync(srcPath)
          .filter((file) => file.endsWith(".ts") || file.endsWith(".js"))
      : [];

    const valid = hasSrc && files.length > 0;
    const reason = valid
      ? undefined
      : hasSrc
      ? "Plugin source directory contains no .ts or .js files."
      : "Plugin is missing a src directory.";

    return {
      name,
      path: pluginPath,
      valid,
      reason,
      files
    };
  }

  listPlugins(): PluginInfo[] {
    return this.plugins;
  }

  validate(): ValidationResult {
    const errors: string[] = [];
    const warnings: string[] = [];

    if (!fs.existsSync(this.pluginRoot)) {
      warnings.push(`Plugin directory not found at ${this.pluginRoot}`);
    }

    this.plugins.forEach((plugin) => {
      if (!plugin.valid) {
        errors.push(`${plugin.name}: ${plugin.reason ?? "Invalid plugin."}`);
      }
    });

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      plugins: this.plugins
    };
  }

  getStatus(): { pluginCount: number; validPlugins: number; invalidPlugins: number; pluginRoot: string } {
    const pluginCount = this.plugins.length;
    const validPlugins = this.plugins.filter((plugin) => plugin.valid).length;
    const invalidPlugins = pluginCount - validPlugins;

    return {
      pluginCount,
      validPlugins,
      invalidPlugins,
      pluginRoot: this.pluginRoot
    };
  }

  watchPlugins(callback: (plugins: PluginInfo[]) => void): fs.FSWatcher | null {
    if (!fs.existsSync(this.pluginRoot)) {
      logger.warn(`No plugin directory found at ${this.pluginRoot}. Watch disabled.`);
      return null;
    }

    const watcher = fs.watch(this.pluginRoot, { recursive: true }, () => {
      this.loadPlugins();
      callback(this.plugins);
    });

    return watcher;
  }
}
