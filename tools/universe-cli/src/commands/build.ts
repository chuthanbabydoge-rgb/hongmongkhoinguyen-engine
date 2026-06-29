import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const buildCommand = new Command("build")
  .description("Build the workspace or project")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.build();
  });
