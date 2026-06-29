import { Command } from "commander";
import { ServerSDK } from "../ServerSDK.js";
import { LogLevel } from "../ServerLogger.js";

export function createServerCommand(): Command {
  const command = new Command("server");
  command.description("Server system management");

  command
    .command("start")
    .description("Start the server system")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      sdk.initialize();
      console.log("Server system started");
    });

  command
    .command("stop")
    .description("Stop the server system")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      sdk.shutdown();
      console.log("Server system stopped");
    });

  command
    .command("stats")
    .description("Show server statistics")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      const stats = sdk.getManager().getStatistics();
      console.log("Server Statistics:");
      console.log(`  Total Servers: ${stats.getTotalServers()}`);
      console.log(`  Active Servers: ${stats.getActiveServers()}`);
      console.log(`  Total Players: ${stats.getTotalPlayers()}`);
      console.log(`  Total Connections: ${stats.getTotalConnections()}`);
      console.log(`  Uptime: ${stats.getUptime()} ms`);
      console.log(`  Memory Usage: ${stats.getMemoryUsage()} MB`);
      console.log(`  CPU Usage: ${stats.getCpuUsage()}%`);
    });

  command
    .command("validate")
    .description("Validate server configuration")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      const validator = sdk.getManager().getValidator();
      const result = validator.validateServerId("test-server-1");
      console.log("Validation Result:", result.isValid() ? "Valid" : "Invalid");
      if (!result.isValid()) {
        console.log("Errors:", result.getErrors());
      }
    });

  command
    .command("version")
    .description("Show server version")
    .action(() => {
      console.log("Server SDK v1.0.0");
    });

  command
    .command("logs")
    .option("-l, --level <level>", "Log level (debug, info, warning, error)", "info")
    .description("Show server logs")
    .action((options) => {
      const sdk = ServerSDK.getInstance();
      const logger = sdk.getManager().getLogger();
      const logs = logger.getLogs();
      console.log("Server Logs:");
      logs.forEach((log) => {
        console.log(`  [${LogLevel[log.level]}] ${log.message}`);
      });
    });

  command
    .command("clear-logs")
    .description("Clear server logs")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      const logger = sdk.getManager().getLogger();
      logger.clear();
      console.log("Server logs cleared");
    });

  command
    .command("reset-stats")
    .description("Reset server statistics")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      const stats = sdk.getManager().getStatistics();
      stats.reset();
      console.log("Server statistics reset");
    });

  command
    .command("settings")
    .description("Show server settings")
    .action(() => {
      const sdk = ServerSDK.getInstance();
      const context = sdk.getManager().getContext();
      console.log("Server Settings:");
      console.log(`  Max Players: ${context.getMaxPlayers()}`);
      console.log(`  Tick Rate: ${context.getTickRate()}`);
      console.log(`  Region: ${context.getRegion()}`);
      console.log(`  Persistence: ${context.isPersistenceEnabled()}`);
      console.log(`  Clustering: ${context.isClusteringEnabled()}`);
    });

  return command;
}
