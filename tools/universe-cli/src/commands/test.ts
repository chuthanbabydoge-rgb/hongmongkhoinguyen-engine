import { Command } from "commander";
import { RuntimeManager } from "../runtime/RuntimeManager.js";

export const testCommand = new Command("test")
  .description("Run tests")
  .action(async () => {
    const runtime = new RuntimeManager();
    await runtime.test();
  });
