import { Command } from "commander";
import { PluginManager } from "../plugin/PluginManager.js";
import { PluginTemplate } from "../plugin/PluginTemplate.js";
import { PluginValidator } from "../plugin/PluginValidator.js";
import { PluginManifestParser } from "../plugin/PluginManifest.js";
import fs from "node:fs";
import path from "node:path";

export const pluginCommand = new Command("plugin")
  .description("Plugin management commands");

pluginCommand
  .command("create")
  .description("Create a new plugin")
  .argument("<name>")
  .option("-a, --author <author>", "Plugin author")
  .option("-d, --description <description>", "Plugin description")
  .action(async (name: string, options: { author?: string; description?: string }) => {
    const targetPath = path.join(process.cwd(), name);
    PluginTemplate.create(name, targetPath, options);
    console.log(`Plugin created at ${targetPath}`);
  });

pluginCommand
  .command("install")
  .description("Install a plugin")
  .argument("<plugin>")
  .option("-v, --version <version>", "Plugin version")
  .action(async (pluginName: string, options: { version?: string }) => {
    const manager = PluginManager.getInstance();
    await manager.install(pluginName, options.version);
    console.log(`Plugin ${pluginName} installed`);
  });

pluginCommand
  .command("uninstall")
  .description("Uninstall a plugin")
  .argument("<plugin>")
  .action(async (pluginName: string) => {
    const manager = PluginManager.getInstance();
    await manager.uninstall(pluginName);
    console.log(`Plugin ${pluginName} uninstalled`);
  });

pluginCommand
  .command("enable")
  .description("Enable a plugin")
  .argument("<plugin>")
  .action(async (pluginName: string) => {
    const manager = PluginManager.getInstance();
    const success = manager.enable(pluginName);
    if (success) {
      console.log(`Plugin ${pluginName} enabled`);
    } else {
      console.log(`Failed to enable plugin ${pluginName}`);
    }
  });

pluginCommand
  .command("disable")
  .description("Disable a plugin")
  .argument("<plugin>")
  .action(async (pluginName: string) => {
    const manager = PluginManager.getInstance();
    const success = manager.disable(pluginName);
    if (success) {
      console.log(`Plugin ${pluginName} disabled`);
    } else {
      console.log(`Failed to disable plugin ${pluginName}`);
    }
  });

pluginCommand
  .command("list")
  .description("List all plugins")
  .action(async () => {
    const manager = PluginManager.getInstance();
    const plugins = manager.list();
    console.log("Installed plugins:");
    plugins.forEach((plugin) => {
      const status = plugin.enabled ? "enabled" : "disabled";
      console.log(`- ${plugin.name}@${plugin.version} (${status})`);
    });
  });

pluginCommand
  .command("info")
  .description("Show plugin information")
  .argument("<plugin>")
  .action(async (pluginName: string) => {
    const manager = PluginManager.getInstance();
    const plugin = manager.info(pluginName);
    if (plugin) {
      console.log(JSON.stringify(plugin, null, 2));
    } else {
      console.log(`Plugin not found: ${pluginName}`);
    }
  });

pluginCommand
  .command("validate")
  .description("Validate plugin manifest")
  .option("-m, --manifest <path>", "Path to hmk-plugin.json", "hmk-plugin.json")
  .action(async (options: { manifest: string }) => {
    if (!fs.existsSync(options.manifest)) {
      console.log(`Manifest file not found: ${options.manifest}`);
      return;
    }
    const content = fs.readFileSync(options.manifest, "utf8");
    const manifest = PluginManifestParser.parse(content);
    const validator = new PluginValidator();
    const result = validator.validateManifest(manifest);
    console.log(JSON.stringify(result, null, 2));
  });
