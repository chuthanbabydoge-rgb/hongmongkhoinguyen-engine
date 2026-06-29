import { Command } from "commander";
import { ReplicationSDK } from "../ReplicationSDK.js";
import { LogLevel } from "../ReplicationLogger.js";

export function createReplicationCommand(): Command {
  const command = new Command("replication");
  command.description("Replication system management");

  command
    .command("start")
    .description("Start the replication system")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      sdk.initialize();
      console.log("Replication system started");
    });

  command
    .command("stop")
    .description("Stop the replication system")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      sdk.shutdown();
      console.log("Replication system stopped");
    });

  command
    .command("stats")
    .description("Show replication statistics")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      const stats = sdk.getManager().getStatistics();
      console.log("Replication Statistics:");
      console.log(`  Entities Replicated: ${stats.getEntitiesReplicated()}`);
      console.log(`  Components Replicated: ${stats.getComponentsReplicated()}`);
      console.log(`  Snapshots Sent: ${stats.getSnapshotsSent()}`);
      console.log(`  Snapshots Received: ${stats.getSnapshotsReceived()}`);
      console.log(`  Delta Size: ${stats.getDeltaSize()} bytes`);
      console.log(`  Full Size: ${stats.getFullSize()} bytes`);
      console.log(`  Bandwidth Used: ${stats.getBandwidthUsed()} bytes`);
      console.log(`  Compression Ratio: ${(stats.getCompressionRatio() * 100).toFixed(2)}%`);
    });

  command
    .command("validate")
    .description("Validate replication configuration")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      const validator = sdk.getManager().getValidator();
      const result = validator.validateEntity("test-entity");
      console.log("Validation Result:", result.isValid() ? "Valid" : "Invalid");
      if (!result.isValid()) {
        console.log("Errors:", result.getErrors());
      }
    });

  command
    .command("version")
    .description("Show replication version")
    .action(() => {
      console.log("Replication SDK v1.0.0");
    });

  command
    .command("logs")
    .option("-l, --level <level>", "Log level (debug, info, warning, error)", "info")
    .description("Show replication logs")
    .action((options) => {
      const sdk = ReplicationSDK.getInstance();
      const logger = sdk.getManager().getLogger();
      const logs = logger.getLogs();
      console.log("Replication Logs:");
      logs.forEach((log) => {
        console.log(`  [${LogLevel[log.level]}] ${log.message}`);
      });
    });

  command
    .command("clear-logs")
    .description("Clear replication logs")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      const logger = sdk.getManager().getLogger();
      logger.clear();
      console.log("Replication logs cleared");
    });

  command
    .command("reset-stats")
    .description("Reset replication statistics")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      const stats = sdk.getManager().getStatistics();
      stats.reset();
      console.log("Replication statistics reset");
    });

  command
    .command("settings")
    .description("Show replication settings")
    .action(() => {
      const sdk = ReplicationSDK.getInstance();
      const context = sdk.getManager().getContext();
      console.log("Replication Settings:");
      console.log(`  Tick Rate: ${context.getTickRate()}`);
      console.log(`  Snapshot Interval: ${context.getSnapshotInterval()}`);
      console.log(`  Delta Compression: ${context.isDeltaCompressionEnabled()}`);
      console.log(`  Interest Management: ${context.isInterestManagementEnabled()}`);
      console.log(`  Relevance Radius: ${context.getRelevanceRadius()}`);
    });

  return command;
}
