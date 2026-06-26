import { Command } from "commander";
import { hongMongKhoiNguyenRegistry } from "../registry/index.js";

export const registryCommand = new Command("registry").description("Manage the HongMongKhoiNguyen registry");

const reloadCommand = new Command("reload")
  .description("Reload the registry and plugin definitions")
  .option("-w, --watch", "Watch the plugin directory for changes and reload automatically")
  .action((options: { watch?: boolean }) => {
    const plugins = hongMongKhoiNguyenRegistry.loadPlugins();
    console.log(`Registry reloaded. ${plugins.length} plugin(s) discovered.`);

    if (options.watch) {
      const watcher = hongMongKhoiNguyenRegistry.watchPlugins((updatedPlugins: { name: string; valid: boolean }[]) => {
        console.log(`HongMongKhoiNguyen plugin registry refreshed. ${updatedPlugins.length} plugin(s) discovered.`);
        updatedPlugins.forEach((plugin) => {
          console.log(`- ${plugin.name} [${plugin.valid ? "VALID" : "INVALID"}]`);
        });
      });

        if (watcher) {
        console.log("Watching plugin directory for changes...");
      }
    }
  });

registryCommand.addCommand(reloadCommand);
