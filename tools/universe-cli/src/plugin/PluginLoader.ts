import fs from "node:fs";
import path from "node:path";
import { Plugin, PluginAPI } from "./Plugin.js";
import { PluginManifest, PluginManifestParser } from "./PluginManifest.js";
import { PluginValidator } from "./PluginValidator.js";

export class PluginLoader {
  private validator = new PluginValidator();

  load(pluginPath: string): Plugin | null {
    const manifestPath = path.join(pluginPath, "hmk-plugin.json");
    if (!fs.existsSync(manifestPath)) {
      return null;
    }

    try {
      const content = fs.readFileSync(manifestPath, "utf8");
      const manifest = PluginManifestParser.parse(content);
      const validation = this.validator.validateManifest(manifest);

      if (!validation.valid) {
        console.error(`Plugin validation failed: ${validation.errors.join(", ")}`);
        return null;
      }

      return PluginManifestParser.toPlugin(manifest, pluginPath);
    } catch (error) {
      console.error(`Failed to load plugin from ${pluginPath}: ${(error as Error).message}`);
      return null;
    }
  }

  async loadAPI(plugin: Plugin): Promise<PluginAPI | null> {
    const mainPath = path.join(plugin.path, plugin.main);
    if (!fs.existsSync(mainPath)) {
      console.error(`Main entry point not found: ${mainPath}`);
      return null;
    }

    try {
      const module = await import(mainPath);
      return module.default ?? module;
    } catch (error) {
      console.error(`Failed to load plugin API from ${mainPath}: ${(error as Error).message}`);
      return null;
    }
  }
}
