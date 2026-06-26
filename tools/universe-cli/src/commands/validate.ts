import { Command } from "commander";
import { hongMongKhoiNguyenRegistry } from "../registry/index.js";

export const validateCommand = new Command("validate")
  .description("Validate registry and plugin configuration")
  .action(() => {
    const result = hongMongKhoiNguyenRegistry.validate();

    if (result.valid) {
      console.log("Hồng Mông Khởi Nguyên validation passed.");
    } else {
      console.log("Hồng Mông Khởi Nguyên validation failed.");
      result.errors.forEach((error: string) => console.log(`- ERROR: ${error}`));
      if (result.warnings.length > 0) {
        result.warnings.forEach((warning: string) => console.log(`- WARNING: ${warning}`));
      }
    }
  });
