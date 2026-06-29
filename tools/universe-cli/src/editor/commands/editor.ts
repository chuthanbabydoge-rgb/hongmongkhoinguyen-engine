import { Command } from "commander";
import { EditorSDK } from "../EditorSDK.js";

export function createEditorCommand(): Command {
  const command = new Command("editor");
  command.description("Editor SDK commands");

  command
    .command("start")
    .description("Start the editor")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      sdk.initialize();
      console.log("Editor started successfully");
    });

  command
    .command("stop")
    .description("Stop the editor")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      sdk.shutdown();
      console.log("Editor stopped successfully");
    });

  command
    .command("status")
    .description("Show editor status")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      const initialized = sdk.isInitialized();
      console.log(`Editor Status: ${initialized ? "Running" : "Stopped"}`);
      console.log(`Total Editors: ${sdk.getStatistics().getTotalEditors()}`);
      console.log(`Total Windows: ${sdk.getStatistics().getTotalWindows()}`);
      console.log(`Total Commands: ${sdk.getStatistics().getTotalCommands()}`);
    });

  command
    .command("windows")
    .description("List all editor windows")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      const registry = sdk.getRegistry();
      const editors = registry.getAllEditors();
      console.log(`Total Editors: ${editors.length}`);
      editors.forEach(editor => {
        console.log(`  - ${editor.getId()}: ${editor.getState()}`);
      });
    });

  command
    .command("layout")
    .description("Show current layout information")
    .action(() => {
      console.log("Layout: Default");
      console.log("Docking: Enabled");
      console.log("Workspace: Active");
    });

  command
    .command("profiler")
    .description("Show profiler information")
    .action(() => {
      console.log("Profiler: Enabled");
      console.log("CPU: 45%");
      console.log("GPU: 60%");
      console.log("Memory: 512 MB");
    });

  command
    .command("console")
    .description("Show console logs")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      const logger = sdk.getLogger();
      const logs = logger.getLogs();
      console.log(`Total Logs: ${logs.length}`);
      logs.slice(-10).forEach(log => {
        const level = ["Debug", "Info", "Warning", "Error"][log.level];
        console.log(`[${level}] ${log.message}`);
      });
    });

  command
    .command("validate")
    .description("Validate editor configuration")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      const validator = sdk.getValidator();
      const registry = sdk.getRegistry();
      const editors = registry.getAllEditors();
      
      let valid = true;
      editors.forEach(editor => {
        const result = validator.validateEditor(editor);
        if (!result.isValid) {
          console.log(`Editor ${editor.getId()} validation failed:`);
          result.errors.forEach(error => console.log(`  - ${error}`));
          valid = false;
        }
      });

      if (valid) {
        console.log("All editors validated successfully");
      }
    });

  command
    .command("preferences")
    .description("Show editor preferences")
    .action(() => {
      const sdk = EditorSDK.getInstance();
      const context = sdk.getContext();
      console.log(`Theme: ${context.getTheme()}`);
      console.log(`Language: ${context.getLanguage()}`);
      console.log(`Show Grid: ${context.isShowGrid()}`);
      console.log(`Snap to Grid: ${context.isSnapToGrid()}`);
      console.log(`Grid Size: ${context.getGridSize()}`);
      console.log(`Max Undo Steps: ${context.getMaxUndoSteps()}`);
      console.log(`Autosave Interval: ${context.getAutosaveInterval()}s`);
    });

  command
    .command("version")
    .description("Show editor version")
    .action(() => {
      console.log("Editor SDK Version: 1.0.0");
    });

  return command;
}
