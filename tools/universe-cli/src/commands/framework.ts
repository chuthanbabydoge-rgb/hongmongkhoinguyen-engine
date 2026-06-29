import path from "node:path";
import { Command } from "commander";
import { FrameworkManager } from "../framework/FrameworkManager.js";
import { FrameworkTemplate } from "../framework/FrameworkTemplate.js";

const frameworkCommand = new Command("framework").description("Manage HongMongKhoiNguyen frameworks");

frameworkCommand
  .command("create")
  .description("Create a new framework")
  .argument("<name>")
  .argument("<type>")
  .option("-o, --output <outputPath>", "Output directory")
  .action(async (name: string, type: string, options: { output?: string }) => {
    const outputPath = options.output ?? process.cwd();
    FrameworkTemplate.generate(name, type, outputPath);
    console.log(`Framework created: ${name}`);
  });

frameworkCommand
  .command("install")
  .description("Install a framework")
  .argument("<frameworkId>")
  .option("-p, --project <projectRoot>", "Project root directory")
  .action(async (frameworkId: string, options: { project?: string }) => {
    const manager = FrameworkManager.getInstance();
    const projectRoot = options.project ?? process.cwd();
    const success = await manager.install(frameworkId, projectRoot);
    if (success) {
      console.log(`Framework installed: ${frameworkId}`);
    } else {
      console.error(`Failed to install framework: ${frameworkId}`);
    }
  });

frameworkCommand
  .command("uninstall")
  .description("Uninstall a framework")
  .argument("<frameworkId>")
  .option("-p, --project <projectRoot>", "Project root directory")
  .action(async (frameworkId: string, options: { project?: string }) => {
    const manager = FrameworkManager.getInstance();
    const projectRoot = options.project ?? process.cwd();
    const success = await manager.uninstall(frameworkId, projectRoot);
    if (success) {
      console.log(`Framework uninstalled: ${frameworkId}`);
    } else {
      console.error(`Failed to uninstall framework: ${frameworkId}`);
    }
  });

frameworkCommand
  .command("enable")
  .description("Enable a framework")
  .argument("<frameworkId>")
  .action(async (frameworkId: string) => {
    const manager = FrameworkManager.getInstance();
    const success = manager.enable(frameworkId);
    if (success) {
      console.log(`Framework enabled: ${frameworkId}`);
    } else {
      console.error(`Failed to enable framework: ${frameworkId}`);
    }
  });

frameworkCommand
  .command("disable")
  .description("Disable a framework")
  .argument("<frameworkId>")
  .action(async (frameworkId: string) => {
    const manager = FrameworkManager.getInstance();
    const success = manager.disable(frameworkId);
    if (success) {
      console.log(`Framework disabled: ${frameworkId}`);
    } else {
      console.error(`Failed to disable framework: ${frameworkId}`);
    }
  });

frameworkCommand
  .command("list")
  .description("List all frameworks")
  .action(async () => {
    const manager = FrameworkManager.getInstance();
    const frameworks = manager.list();
    console.log("Available frameworks:");
    frameworks.forEach((framework) => {
      console.log(`- ${framework.id} - ${framework.displayName} (${framework.type}) - ${framework.enabled ? "enabled" : "disabled"}`);
    });
  });

frameworkCommand
  .command("info")
  .description("Show framework information")
  .argument("<frameworkId>")
  .action(async (frameworkId: string) => {
    const manager = FrameworkManager.getInstance();
    const framework = manager.info(frameworkId);
    if (!framework) {
      console.error(`Framework not found: ${frameworkId}`);
      return;
    }
    console.log(`id: ${framework.id}`);
    console.log(`name: ${framework.name}`);
    console.log(`displayName: ${framework.displayName}`);
    console.log(`version: ${framework.version}`);
    console.log(`type: ${framework.type}`);
    console.log(`author: ${framework.author}`);
    console.log(`description: ${framework.description}`);
    console.log(`engine: ${framework.engine}`);
    console.log(`entry: ${framework.entry}`);
    console.log(`state: ${framework.state}`);
    console.log(`enabled: ${framework.enabled}`);
    console.log(`permissions: ${framework.permissions.join(", ")}`);
    console.log(`dependencies: ${JSON.stringify(framework.dependencies, null, 2)}`);
  });

frameworkCommand
  .command("validate")
  .description("Validate a framework")
  .argument("<frameworkId>")
  .action(async (frameworkId: string) => {
    const manager = FrameworkManager.getInstance();
    const valid = await manager.validate(frameworkId);
    if (valid) {
      console.log(`Framework validation: PASS`);
    } else {
      console.log(`Framework validation: FAIL`);
    }
  });

export { frameworkCommand };
