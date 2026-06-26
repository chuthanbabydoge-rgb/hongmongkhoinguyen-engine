import { Command } from "commander";
import { registry } from "../registry/index.js";

export const generateCommand = new Command("generate")
  .description("Generate Hồng Mông Khởi Nguyên resources");

generateCommand
  .command("engine")
  .description("Generate a new engine")
  .argument("<name>")
  .action((name: string) => {
    registry.run("engine", name);
  });

generateCommand
  .command("service")
  .description("Generate a new service")
  .argument("<name>")
  .action((name: string) => {
    registry.run("service", name);
  });

generateCommand
  .command("plugin")
  .description("Generate a new plugin")
  .argument("<name>")
  .action((name: string) => {
    registry.run("plugin", name);
  });

generateCommand
  .command("sdk")
  .description("Generate a new sdk")
  .argument("<name>")
  .action((name: string) => {
    registry.run("sdk", name);
  });

generateCommand
  .command("project")
  .description("Generate a new project")
  .argument("<name>")
  .action((name: string) => {
    registry.run("project", name);
  });