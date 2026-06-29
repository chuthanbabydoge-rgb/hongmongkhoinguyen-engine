import { Command } from "commander";
import { WorldManager } from "../world/WorldManager.js";

export const worldCommand = new Command("world")
  .description("World management commands");

worldCommand
  .command("create")
  .description("Create a new world")
  .argument("<name>")
  .argument("<displayName>")
  .action(async (name: string, displayName: string) => {
    const manager = await WorldManager.getInstance();
    const world = await manager.create(name, displayName);
    if (world) {
      console.log(`World created: ${world.id}`);
    } else {
      console.log("Failed to create world");
    }
  });

worldCommand
  .command("open")
  .description("Open a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const opened = await manager.open(world);
    if (opened) {
      console.log(`World opened: ${opened.id}`);
    } else {
      console.log("Failed to open world");
    }
  });

worldCommand
  .command("save")
  .description("Save a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const saved = await manager.save(world);
    if (saved) {
      console.log("World saved successfully");
    } else {
      console.log("Failed to save world");
    }
  });

worldCommand
  .command("close")
  .description("Close a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const closed = await manager.close(world);
    if (closed) {
      console.log("World closed successfully");
    } else {
      console.log("Failed to close world");
    }
  });

worldCommand
  .command("list")
  .description("List all worlds")
  .action(async () => {
    const manager = await WorldManager.getInstance();
    const worlds = manager.list();
    console.log("Worlds:");
    worlds.forEach((world) => {
      console.log(`- ${world.id} - ${world.displayName}`);
    });
  });

worldCommand
  .command("info")
  .description("Show world information")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const info = manager.info(world);
    if (info) {
      console.log(`id: ${info.id}`);
      console.log(`name: ${info.name}`);
      console.log(`displayName: ${info.displayName}`);
      console.log(`version: ${info.version}`);
      console.log(`author: ${info.author}`);
      console.log(`createdAt: ${info.createdAt}`);
      console.log(`updatedAt: ${info.updatedAt}`);
    } else {
      console.log("World not found");
    }
  });

worldCommand
  .command("validate")
  .description("Validate a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const valid = await manager.validate(world);
    if (valid) {
      console.log("World validation: PASS");
    } else {
      console.log("World validation: FAIL");
    }
  });

worldCommand
  .command("build")
  .description("Build a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const built = await manager.build(world);
    if (built) {
      console.log("World built successfully");
    } else {
      console.log("Failed to build world");
    }
  });

worldCommand
  .command("clone")
  .description("Clone a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const cloned = await manager.clone(world);
    if (cloned) {
      console.log(`World cloned: ${cloned.id}`);
    } else {
      console.log("Failed to clone world");
    }
  });

worldCommand
  .command("remove")
  .description("Remove a world")
  .argument("<world>")
  .action(async (world: string) => {
    const manager = await WorldManager.getInstance();
    const removed = manager.remove(world);
    if (removed) {
      console.log("World removed successfully");
    } else {
      console.log("Failed to remove world");
    }
  });
