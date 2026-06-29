import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const watchCommand = new Command("watch")
  .description("Watch for changes")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.watch();
  });
