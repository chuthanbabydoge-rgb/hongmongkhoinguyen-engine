import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const publishCommand = new Command("publish")
  .description("Publish the workspace or project")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.publish();
  });
