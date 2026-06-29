import { PackageManager } from "../package/PackageManager.js";
import { Plugin } from "./Plugin.js";

export class PluginInstaller {
  constructor(private readonly packageManager: PackageManager) {}

  async install(pluginName: string, version?: string): Promise<void> {
    await this.packageManager.install(pluginName, version);
  }

  async uninstall(pluginName: string): Promise<void> {
    await this.packageManager.remove(pluginName);
  }

  async update(pluginName: string): Promise<void> {
    await this.packageManager.update(pluginName);
  }
}
