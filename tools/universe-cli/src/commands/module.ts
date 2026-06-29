import path from "node:path";
import { Command } from "commander";
import { ModuleManager } from "../modules/ModuleManager.js";

const moduleCommand = new Command("module").description("Manage HongMongKhoiNguyen modules");

const ensureProjectRoot = (project?: string): string => {
  return project ? path.resolve(project) : process.cwd();
};

moduleCommand
  .command("list")
  .description("List available and installed modules")
  .option("-p, --project <projectRoot>", "Project root directory")
  .action(async (options: { project?: string }) => {
    const manager = await ModuleManager.create();
    const projectRoot = ensureProjectRoot(options.project);
    const installed = manager.listInstalled(projectRoot);
    const available = manager.listAvailable();

    console.log("Available modules:");
    available.forEach((module) => {
      const installedMarker = installed.includes(module.id) ? "[installed]" : "";
      console.log(`- ${module.id} ${installedMarker} - ${module.description}`);
    });
    if (installed.length > 0) {
      console.log("\nInstalled modules:");
      installed.forEach((moduleId) => console.log(`- ${moduleId}`));
    }
  });

moduleCommand
  .command("install")
  .description("Install a module and its dependencies")
  .argument("<moduleId>")
  .option("-p, --project <projectRoot>", "Project root directory")
  .action(async (moduleId: string, options: { project?: string }) => {
    const manager = await ModuleManager.create();
    const projectRoot = ensureProjectRoot(options.project);
    manager.install(moduleId, projectRoot);
    console.log(`Module installed: ${moduleId}`);
  });

moduleCommand
  .command("remove")
  .description("Remove a module from the project")
  .argument("<moduleId>")
  .option("-p, --project <projectRoot>", "Project root directory")
  .action(async (moduleId: string, options: { project?: string }) => {
    const manager = await ModuleManager.create();
    const projectRoot = ensureProjectRoot(options.project);
    manager.remove(moduleId, projectRoot);
    console.log(`Module removed: ${moduleId}`);
  });

moduleCommand
  .command("info")
  .description("Show module information")
  .argument("<moduleId>")
  .action(async (moduleId: string) => {
    const manager = await ModuleManager.create();
    const module = manager.info(moduleId);
    if (!module) {
      const suggestion = manager.registry.suggest(moduleId);
      const hint = suggestion ? ` Did you mean '${suggestion}'?` : "";
      throw new Error(`Module not found: ${moduleId}.${hint}`);
    }
    console.log(`id: ${module.id}`);
    console.log(`name: ${module.name}`);
    console.log(`description: ${module.description}`);
    console.log(`version: ${module.version}`);
    console.log(`author: ${module.author}`);
    console.log(`category: ${module.category}`);
    console.log(`dependencies: ${module.dependencies.join(", ")}`);
    console.log(`tags: ${module.tags.join(", ")}`);
  });

export { moduleCommand };
