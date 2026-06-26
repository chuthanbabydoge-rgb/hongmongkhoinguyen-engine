import { Command } from "commander";
import { hongMongKhoiNguyenRegistry } from "../registry/index.js";

export const listCommand = new Command("list")
  .description("List registered Hồng Mông Khởi Nguyên plugins")
  .action(() => {
    const plugins = hongMongKhoiNguyenRegistry.listPlugins();

    if (plugins.length === 0) {
      console.log("No plugins found.");
      return;
    }

    console.log("Detected plugins:");
    plugins.forEach((plugin: { name: string; valid: boolean; reason?: string }) => {
      const status = plugin.valid ? "VALID" : "INVALID";
      const reason = plugin.reason ? ` - ${plugin.reason}` : "";
      console.log(`- ${plugin.name} [${status}]${reason}`);
    });
  });
