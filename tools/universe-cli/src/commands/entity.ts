import { Command } from "commander";
import { EntityManager } from "../entity/EntityManager.js";

export const entityCommand = new Command("entity")
  .description("Entity management commands");

entityCommand
  .command("create")
  .description("Create a new entity")
  .argument("<name>")
  .argument("<displayName>")
  .action(async (name: string, displayName: string) => {
    const manager = await EntityManager.getInstance();
    const entity = await manager.create(name, displayName);
    if (entity) {
      console.log(`Entity created: ${entity.id}`);
    } else {
      console.log("Failed to create entity");
    }
  });

entityCommand
  .command("open")
  .description("Open an entity")
  .argument("<entity>")
  .action(async (entity: string) => {
    const manager = await EntityManager.getInstance();
    const opened = await manager.open(entity);
    if (opened) {
      console.log(`Entity opened: ${opened.id}`);
    } else {
      console.log("Failed to open entity");
    }
  });

entityCommand
  .command("save")
  .description("Save an entity")
  .argument("<entity>")
  .action(async (entity: string) => {
    const manager = await EntityManager.getInstance();
    const saved = await manager.save(entity);
    if (saved) {
      console.log("Entity saved successfully");
    } else {
      console.log("Failed to save entity");
    }
  });

entityCommand
  .command("clone")
  .description("Clone an entity")
  .argument("<entity>")
  .action(async (entity: string) => {
    const manager = await EntityManager.getInstance();
    const cloned = await manager.clone(entity);
    if (cloned) {
      console.log(`Entity cloned: ${cloned.id}`);
    } else {
      console.log("Failed to clone entity");
    }
  });

entityCommand
  .command("remove")
  .description("Remove an entity")
  .argument("<entity>")
  .action(async (entity: string) => {
    const manager = await EntityManager.getInstance();
    const removed = manager.remove(entity);
    if (removed) {
      console.log("Entity removed successfully");
    } else {
      console.log("Failed to remove entity");
    }
  });

entityCommand
  .command("list")
  .description("List all entities")
  .action(async () => {
    const manager = await EntityManager.getInstance();
    const entities = manager.list();
    console.log("Entities:");
    entities.forEach((entity) => {
      console.log(`- ${entity.id} - ${entity.displayName}`);
    });
  });

entityCommand
  .command("info")
  .description("Show entity information")
  .argument("<entity>")
  .action(async (entity: string) => {
    const manager = await EntityManager.getInstance();
    const info = manager.info(entity);
    if (info) {
      console.log(`id: ${info.id}`);
      console.log(`uuid: ${info.uuid}`);
      console.log(`name: ${info.name}`);
      console.log(`displayName: ${info.displayName}`);
      console.log(`type: ${info.type}`);
      console.log(`enabled: ${info.enabled}`);
      console.log(`active: ${info.active}`);
      console.log(`layer: ${info.layer}`);
      console.log(`tags: ${info.tags.join(", ")}`);
      console.log(`createdAt: ${info.createdAt}`);
      console.log(`updatedAt: ${info.updatedAt}`);
    } else {
      console.log("Entity not found");
    }
  });

entityCommand
  .command("validate")
  .description("Validate an entity")
  .argument("<entity>")
  .action(async (entity: string) => {
    const manager = await EntityManager.getInstance();
    const valid = await manager.validate(entity);
    if (valid) {
      console.log("Entity validation: PASS");
    } else {
      console.log("Entity validation: FAIL");
    }
  });
