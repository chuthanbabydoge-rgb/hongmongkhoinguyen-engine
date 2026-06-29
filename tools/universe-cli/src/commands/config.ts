import { Command } from "commander";
import { ConfigurationManager } from "../config/ConfigurationManager.js";
import { ConfigScope } from "../config/Configuration.js";

export const configCommand = new Command("config")
  .description("Manage the configuration system");

configCommand
  .command("list")
  .description("List all configuration values")
  .option("-s, --scope <scope>", "Configuration scope (application, workspace, project, runtime, plugin, framework)")
  .action(async (options: { scope?: ConfigScope }) => {
    const manager = ConfigurationManager.getInstance();
    const config = manager.list(options.scope);
    console.log(JSON.stringify(config, null, 2));
  });

configCommand
  .command("get")
  .description("Get a configuration value")
  .argument("<key>")
  .option("-s, --scope <scope>", "Configuration scope")
  .action(async (key: string, options: { scope?: ConfigScope }) => {
    const manager = ConfigurationManager.getInstance();
    const value = manager.get(key, options.scope);
    console.log(`${key}: ${JSON.stringify(value)}`);
  });

configCommand
  .command("set")
  .description("Set a configuration value")
  .argument("<key>")
  .argument("<value>")
  .option("-s, --scope <scope>", "Configuration scope", "workspace")
  .action(async (key: string, value: string, options: { scope: ConfigScope }) => {
    const manager = ConfigurationManager.getInstance();
    const parsedValue = JSON.parse(value);
    manager.set(key, parsedValue, options.scope);
    console.log(`Set ${key} to ${value}`);
  });

configCommand
  .command("validate")
  .description("Validate configuration against schema")
  .option("-s, --scope <scope>", "Configuration scope", "workspace")
  .action(async (options: { scope: ConfigScope }) => {
    const manager = ConfigurationManager.getInstance();
    const result = manager.validate(options.scope, {});
    console.log(JSON.stringify(result, null, 2));
  });

configCommand
  .command("reload")
  .description("Reload configuration from files")
  .argument("<scope>")
  .action(async (scope: string) => {
    const manager = ConfigurationManager.getInstance();
    manager.reload(scope as ConfigScope);
    console.log(`Configuration reloaded for scope: ${scope}`);
  });
