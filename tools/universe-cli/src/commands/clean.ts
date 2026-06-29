import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const cleanCommand = new Command("clean")
  .description("Clean build artifacts")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.clean();
  });
