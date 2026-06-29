import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const runCommand = new Command("run")
  .description("Run the workspace or project")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.run("run");
  });
