import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const runtimeCommand = new Command("runtime")
  .description("Manage the HongMongKhoiNguyen runtime");

runtimeCommand
  .command("start")
  .description("Start the runtime")
  .action(async () => {
    const runtime = await RuntimeManager.create();
    await runtime.start();
  });

runtimeCommand
  .command("stop")
  .description("Stop the runtime")
  .action(async () => {
    const runtime = await RuntimeManager.create();
    await runtime.stop();
  });

runtimeCommand
  .command("restart")
  .description("Restart the runtime")
  .action(async () => {
    const runtime = await RuntimeManager.create();
    await runtime.restart();
  });

runtimeCommand
  .command("status")
  .description("Show runtime status")
  .action(async () => {
    const runtime = await RuntimeManager.create();
    console.log(JSON.stringify(runtime.status(), null, 2));
  });
