import { Command } from "commander";
import { hongMongKhoiNguyenRegistry } from "../registry/index.js";

export const statusCommand = new Command("status")
  .description("Show Hồng Mông Khởi Nguyên registry status")
  .action(() => {
    const status = hongMongKhoiNguyenRegistry.getStatus();
    console.log("Hồng Mông Khởi Nguyên Registry Status:");
    console.log(`- Plugin root: ${status.pluginRoot}`);
    console.log(`- Total plugins: ${status.pluginCount}`);
    console.log(`- Valid plugins: ${status.validPlugins}`);
    console.log(`- Invalid plugins: ${status.invalidPlugins}`);
  });
