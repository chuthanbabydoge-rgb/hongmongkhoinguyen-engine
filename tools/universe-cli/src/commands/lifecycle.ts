import { Command } from "commander";
import { LifecycleManager } from "../lifecycle/LifecycleManager.js";

export const lifecycleCommand = new Command("lifecycle")
  .description("Manage the engine lifecycle");

lifecycleCommand
  .command("status")
  .description("Show lifecycle status")
  .action(() => {
    const manager = new LifecycleManager();
    console.log(JSON.stringify(manager.status(), null, 2));
  });

lifecycleCommand
  .command("start")
  .description("Start managed lifecycle components")
  .action(async () => {
    const manager = new LifecycleManager();
    await manager.startAll();
  });

lifecycleCommand
  .command("stop")
  .description("Stop managed lifecycle components")
  .action(async () => {
    const manager = new LifecycleManager();
    await manager.stopAll();
  });

lifecycleCommand
  .command("restart")
  .description("Restart managed lifecycle components")
  .action(async () => {
    const manager = new LifecycleManager();
    await manager.restartAll();
  });
