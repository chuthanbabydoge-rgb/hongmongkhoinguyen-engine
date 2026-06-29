import { Plugin, PluginPermission } from "./Plugin.js";

export interface PluginManifest {
  name: string;
  version: string;
  displayName?: string;
  description?: string;
  author?: string;
  engine: string;
  permissions: PluginPermission[];
  main: string;
  dependencies?: Record<string, string>;
  keywords?: string[];
  homepage?: string;
  repository?: string;
  license?: string;
}

export class PluginManifestParser {
  static parse(content: string): PluginManifest {
    return JSON.parse(content) as PluginManifest;
  }

  static stringify(manifest: PluginManifest): string {
    return JSON.stringify(manifest, null, 2);
  }

  static toPlugin(manifest: PluginManifest, path: string): Plugin {
    return {
      name: manifest.name,
      version: manifest.version,
      displayName: manifest.displayName,
      description: manifest.description,
      author: manifest.author,
      engine: manifest.engine,
      permissions: manifest.permissions,
      main: manifest.main,
      path,
      state: "unloaded",
      enabled: true
    };
  }
}
