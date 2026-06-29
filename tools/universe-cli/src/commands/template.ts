import path from "node:path";
import { Command } from "commander";
import { TemplateManager } from "../template/TemplateManager.js";

const templateCommand = new Command("template").description("Manage HongMongKhoiNguyen templates");

templateCommand
  .command("create")
  .description("Create a new template")
  .argument("<name>")
  .option("-t, --type <type>", "Template type", "game")
  .option("-o, --output <outputPath>", "Output directory")
  .action(async (name: string, options: { type?: string; output?: string }) => {
    const manager = await TemplateManager.getInstance();
    const outputPath = options.output ?? process.cwd();
    const success = manager.create(name, options.type ?? "game", outputPath);
    if (success) {
      console.log(`Template created: ${name}`);
    } else {
      console.error(`Failed to create template: ${name}`);
    }
  });

templateCommand
  .command("install")
  .description("Install a template")
  .argument("<template>")
  .action(async (template: string) => {
    const manager = await TemplateManager.getInstance();
    const success = await manager.install(template);
    if (success) {
      console.log(`Template installed: ${template}`);
    } else {
      console.error(`Failed to install template: ${template}`);
    }
  });

templateCommand
  .command("uninstall")
  .description("Uninstall a template")
  .argument("<template>")
  .action(async (template: string) => {
    const manager = await TemplateManager.getInstance();
    const success = await manager.uninstall(template);
    if (success) {
      console.log(`Template uninstalled: ${template}`);
    } else {
      console.error(`Failed to uninstall template: ${template}`);
    }
  });

templateCommand
  .command("enable")
  .description("Enable a template")
  .argument("<template>")
  .action(async (template: string) => {
    const manager = await TemplateManager.getInstance();
    const success = manager.enable(template);
    if (success) {
      console.log(`Template enabled: ${template}`);
    } else {
      console.error(`Failed to enable template: ${template}`);
    }
  });

templateCommand
  .command("disable")
  .description("Disable a template")
  .argument("<template>")
  .action(async (template: string) => {
    const manager = await TemplateManager.getInstance();
    const success = manager.disable(template);
    if (success) {
      console.log(`Template disabled: ${template}`);
    } else {
      console.error(`Failed to disable template: ${template}`);
    }
  });

templateCommand
  .command("list")
  .description("List all templates")
  .action(async () => {
    const manager = await TemplateManager.getInstance();
    const templates = manager.list();
    console.log("Templates:");
    templates.forEach((template) => {
      console.log(`- ${template.id} - ${template.name} (${template.category})`);
    });
  });

templateCommand
  .command("info")
  .description("Show template information")
  .argument("<template>")
  .action(async (template: string) => {
    const manager = await TemplateManager.getInstance();
    const info = manager.info(template);
    if (!info) {
      console.error(`Template not found: ${template}`);
      return;
    }
    console.log(`id: ${info.id}`);
    console.log(`name: ${info.name}`);
    console.log(`description: ${info.description}`);
    console.log(`category: ${info.category}`);
    console.log(`version: ${info.version}`);
    console.log(`author: ${info.author}`);
    console.log(`icon: ${info.icon}`);
    console.log(`supportedPlatforms: ${info.supportedPlatforms.join(", ")}`);
    console.log(`tags: ${info.tags.join(", ")}`);
  });

templateCommand
  .command("validate")
  .description("Validate a template")
  .argument("<template>")
  .action(async (template: string) => {
    const manager = await TemplateManager.getInstance();
    const valid = await manager.validate(template);
    if (valid) {
      console.log(`Template validation: PASS`);
    } else {
      console.log(`Template validation: FAIL`);
    }
  });

templateCommand
  .command("generate")
  .description("Generate a project from a template")
  .argument("<template>")
  .argument("<project>")
  .option("-o, --output <outputPath>", "Output directory")
  .action(async (template: string, project: string, options: { output?: string }) => {
    const manager = await TemplateManager.getInstance();
    const outputPath = options.output ?? process.cwd();
    const success = await manager.generate(template, project, outputPath);
    if (success) {
      console.log(`Project generated: ${project} from template ${template}`);
    } else {
      console.error(`Failed to generate project: ${project}`);
    }
  });

export { templateCommand };
