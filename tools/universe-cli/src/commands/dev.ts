import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const devCommand = new Command("dev")
  .description("Start the development workflow")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.dev();
  });
