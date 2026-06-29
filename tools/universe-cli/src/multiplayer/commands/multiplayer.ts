import { Command } from "commander";
import { MultiplayerSDK } from "../MultiplayerSDK.js";
import { LogLevel } from "../MultiplayerLogger.js";

export function createMultiplayerCommand(): Command {
  const command = new Command("multiplayer");
  command.description("Multiplayer system management");

  command
    .command("start")
    .description("Start the multiplayer system")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      sdk.initialize();
      console.log("Multiplayer system started");
    });

  command
    .command("stop")
    .description("Stop the multiplayer system")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      sdk.shutdown();
      console.log("Multiplayer system stopped");
    });

  command
    .command("stats")
    .description("Show multiplayer statistics")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      const stats = sdk.getManager().getStatistics();
      console.log("Multiplayer Statistics:");
      console.log(`  Total Clients: ${stats.getTotalClients()}`);
      console.log(`  Total Servers: ${stats.getTotalServers()}`);
      console.log(`  Active Connections: ${stats.getActiveConnections()}`);
      console.log(`  Total RPCs: ${stats.getTotalRPCs()}`);
      console.log(`  Total Predictions: ${stats.getTotalPredictions()}`);
      console.log(`  Total Rollbacks: ${stats.getTotalRollbacks()}`);
    });

  command
    .command("validate")
    .description("Validate multiplayer configuration")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      const validator = sdk.getManager().getValidator();
      const result = validator.validateClient({ id: "test-client", host: "localhost", port: 8080 });
      console.log("Validation Result:", result.isValid() ? "Valid" : "Invalid");
      if (!result.isValid()) {
        console.log("Errors:", result.getErrors());
      }
    });

  command
    .command("version")
    .description("Show multiplayer version")
    .action(() => {
      console.log("Multiplayer SDK v1.0.0");
    });

  command
    .command("logs")
    .option("-l, --level <level>", "Log level (debug, info, warning, error)", "info")
    .description("Show multiplayer logs")
    .action((options) => {
      const sdk = MultiplayerSDK.getInstance();
      const logger = sdk.getManager().getLogger();
      const logs = logger.getLogs();
      console.log("Multiplayer Logs:");
      logs.forEach((log: any) => {
        console.log(`  [${LogLevel[log.level]}] ${log.message}`);
      });
    });

  command
    .command("clear-logs")
    .description("Clear multiplayer logs")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      const logger = sdk.getManager().getLogger();
      logger.clear();
      console.log("Multiplayer logs cleared");
    });

  command
    .command("reset-stats")
    .description("Reset multiplayer statistics")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      const stats = sdk.getManager().getStatistics();
      stats.reset();
      console.log("Multiplayer statistics reset");
    });

  command
    .command("settings")
    .description("Show multiplayer settings")
    .action(() => {
      const sdk = MultiplayerSDK.getInstance();
      const context = sdk.getManager().getContext();
      console.log("Multiplayer Settings:");
      console.log(`  Max Players: ${context.getMaxPlayers()}`);
      console.log(`  Tick Rate: ${context.getTickRate()}`);
      console.log(`  Prediction: ${context.isPredictionEnabled()}`);
      console.log(`  Rollback: ${context.isRollbackEnabled()}`);
      console.log(`  RPC: ${context.isRPCEnabled()}`);
    });

  return command;
}
