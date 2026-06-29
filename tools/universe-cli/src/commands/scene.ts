import { Command } from "commander";
import { SceneManager } from "../scene/SceneManager.js";

export const sceneCommand = new Command("scene")
  .description("Scene management commands");

sceneCommand
  .command("create")
  .description("Create a new scene")
  .argument("<name>")
  .action(async (name: string) => {
    const manager = await SceneManager.getInstance();
    const scene = await manager.create(name);
    if (scene) {
      console.log(`Scene created: ${scene.id}`);
    } else {
      console.log("Failed to create scene");
    }
  });

sceneCommand
  .command("open")
  .description("Open a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const opened = await manager.open(scene);
    if (opened) {
      console.log(`Scene opened: ${opened.id}`);
    } else {
      console.log("Failed to open scene");
    }
  });

sceneCommand
  .command("save")
  .description("Save a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const saved = await manager.save(scene);
    if (saved) {
      console.log("Scene saved successfully");
    } else {
      console.log("Failed to save scene");
    }
  });

sceneCommand
  .command("close")
  .description("Close a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const closed = await manager.close(scene);
    if (closed) {
      console.log("Scene closed successfully");
    } else {
      console.log("Failed to close scene");
    }
  });

sceneCommand
  .command("list")
  .description("List all scenes")
  .action(async () => {
    const manager = await SceneManager.getInstance();
    const scenes = manager.list();
    console.log("Scenes:");
    scenes.forEach((scene) => {
      console.log(`- ${scene.id} - ${scene.name}`);
    });
  });

sceneCommand
  .command("info")
  .description("Show scene information")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const info = manager.info(scene);
    if (info) {
      console.log(`id: ${info.id}`);
      console.log(`name: ${info.name}`);
      console.log(`version: ${info.version}`);
      console.log(`author: ${info.author}`);
      console.log(`createdAt: ${info.createdAt}`);
      console.log(`updatedAt: ${info.updatedAt}`);
    } else {
      console.log("Scene not found");
    }
  });

sceneCommand
  .command("validate")
  .description("Validate a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const valid = await manager.validate(scene);
    if (valid) {
      console.log("Scene validation: PASS");
    } else {
      console.log("Scene validation: FAIL");
    }
  });

sceneCommand
  .command("build")
  .description("Build a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const built = await manager.build(scene);
    if (built) {
      console.log("Scene built successfully");
    } else {
      console.log("Failed to build scene");
    }
  });

sceneCommand
  .command("clone")
  .description("Clone a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const cloned = await manager.clone(scene);
    if (cloned) {
      console.log(`Scene cloned: ${cloned.id}`);
    } else {
      console.log("Failed to clone scene");
    }
  });

sceneCommand
  .command("remove")
  .description("Remove a scene")
  .argument("<scene>")
  .action(async (scene: string) => {
    const manager = await SceneManager.getInstance();
    const removed = manager.remove(scene);
    if (removed) {
      console.log("Scene removed successfully");
    } else {
      console.log("Failed to remove scene");
    }
  });
