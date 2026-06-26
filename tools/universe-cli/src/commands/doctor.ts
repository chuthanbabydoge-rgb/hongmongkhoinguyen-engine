import { Command } from "commander";
import { hongMongKhoiNguyenRegistry } from "../registry/index.js";

export const doctorCommand = new Command("doctor")
  .description("Run a diagnostic check for the Hồng Mông Khởi Nguyên registry and plugins")
  .action(() => {
    const status = hongMongKhoiNguyenRegistry.getStatus();
    const validation = hongMongKhoiNguyenRegistry.validate();

    console.log("Hồng Mông Khởi Nguyên doctor report:");
    console.log(`- Plugin root: ${status.pluginRoot}`);
    console.log(`- Total plugins: ${status.pluginCount}`);
    console.log(`- Valid plugins: ${status.validPlugins}`);
    console.log(`- Invalid plugins: ${status.invalidPlugins}`);

    if (!validation.valid) {
      console.log("Plugin validation errors:");
      validation.errors.forEach((error: string) => console.log(`  - ${error}`));
    }

    if (validation.warnings.length > 0) {
      console.log("Warnings:");
      validation.warnings.forEach((warning: string) => console.log(`  - ${warning}`));
    }

    if (validation.valid) {
      console.log("Doctor check completed: OK.");
    } else {
      console.log("Doctor check completed: issues found.");
    }
  });
