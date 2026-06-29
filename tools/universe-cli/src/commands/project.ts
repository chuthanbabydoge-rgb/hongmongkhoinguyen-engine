import path from "node:path";
import { Command } from "commander";
import { ProjectManager } from "../project/ProjectManager.js";

const projectCommand = new Command("project").description("Manage HongMongKhoiNguyen projects");

projectCommand
  .command("create")
  .description("Create a new project")
  .argument("<name>")
  .option("-f, --framework <framework>", "Framework to use", "game")
  .option("-o, --output <outputPath>", "Output directory")
  .action(async (name: string, options: { framework?: string; output?: string }) => {
    const manager = ProjectManager.getInstance();
    const outputPath = options.output ?? process.cwd();
    const success = manager.create(name, options.framework ?? "game", outputPath);
    if (success) {
      console.log(`Project created: ${name}`);
    } else {
      console.error(`Failed to create project: ${name}`);
    }
  });

projectCommand
  .command("open")
  .description("Open a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const success = await manager.open(projectId);
    if (success) {
      console.log(`Project opened: ${projectId}`);
    } else {
      console.error(`Failed to open project: ${projectId}`);
    }
  });

projectCommand
  .command("close")
  .description("Close a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const success = await manager.close(projectId);
    if (success) {
      console.log(`Project closed: ${projectId}`);
    } else {
      console.error(`Failed to close project: ${projectId}`);
    }
  });

projectCommand
  .command("list")
  .description("List all projects")
  .action(async () => {
    const manager = ProjectManager.getInstance();
    const projects = manager.list();
    console.log("Projects:");
    projects.forEach((project) => {
      console.log(`- ${project.id} - ${project.displayName} (${project.type}) - ${project.state}`);
    });
  });

projectCommand
  .command("info")
  .description("Show project information")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const project = manager.info(projectId);
    if (!project) {
      console.error(`Project not found: ${projectId}`);
      return;
    }
    console.log(`id: ${project.id}`);
    console.log(`name: ${project.name}`);
    console.log(`displayName: ${project.displayName}`);
    console.log(`version: ${project.version}`);
    console.log(`type: ${project.type}`);
    console.log(`framework: ${project.framework}`);
    console.log(`engine: ${project.engine}`);
    console.log(`workspace: ${project.workspace}`);
    console.log(`runtime: ${project.runtime}`);
    console.log(`state: ${project.state}`);
    console.log(`path: ${project.path}`);
    console.log(`createdAt: ${project.createdAt}`);
    console.log(`openedAt: ${project.openedAt}`);
    console.log(`builtAt: ${project.builtAt}`);
  });

projectCommand
  .command("validate")
  .description("Validate a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const valid = await manager.validate(projectId);
    if (valid) {
      console.log(`Project validation: PASS`);
    } else {
      console.log(`Project validation: FAIL`);
    }
  });

projectCommand
  .command("build")
  .description("Build a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const success = await manager.build(projectId);
    if (success) {
      console.log(`Project built: ${projectId}`);
    } else {
      console.error(`Failed to build project: ${projectId}`);
    }
  });

projectCommand
  .command("clean")
  .description("Clean a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const success = await manager.clean(projectId);
    if (success) {
      console.log(`Project cleaned: ${projectId}`);
    } else {
      console.error(`Failed to clean project: ${projectId}`);
    }
  });

projectCommand
  .command("doctor")
  .description("Run diagnostics on a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const result = manager.doctor(projectId);
    console.log(`Validation result: ${result.valid ? "PASS" : "FAIL"}`);
    if (result.errors.length > 0) {
      console.log("Errors:");
      result.errors.forEach((err) => console.log(`  - ${err}`));
    }
    if (result.warnings.length > 0) {
      console.log("Warnings:");
      result.warnings.forEach((warn) => console.log(`  - ${warn}`));
    }
  });

projectCommand
  .command("remove")
  .description("Remove a project")
  .argument("<projectId>")
  .action(async (projectId: string) => {
    const manager = ProjectManager.getInstance();
    const success = await manager.remove(projectId);
    if (success) {
      console.log(`Project removed: ${projectId}`);
    } else {
      console.error(`Failed to remove project: ${projectId}`);
    }
  });

export { projectCommand };
