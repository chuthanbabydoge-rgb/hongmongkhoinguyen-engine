import { Command } from "commander";
import { AISDK } from "../AISDK.js";
import { AIManager } from "../AIManager.js";
import { AIStatistics } from "../AIStatistics.js";
import { AILogger } from "../AILogger.js";

export function createAICommand(): Command {
  const command = new Command("ai");
  command.description("AI Engine management and diagnostics");

  command
    .command("start")
    .description("Start the AI engine")
    .action(() => {
      const sdk = AISDK.getInstance();
      sdk.initialize();
      console.log("AI Engine started");
    });

  command
    .command("stop")
    .description("Stop the AI engine")
    .action(() => {
      const sdk = AISDK.getInstance();
      sdk.shutdown();
      console.log("AI Engine stopped");
    });

  command
    .command("list")
    .description("List all AI agents")
    .action(() => {
      const manager = AIManager.getInstance();
      const agents = manager.getAgents();
      console.log(`Total agents: ${agents.length}`);
      agents.forEach(agent => {
        console.log(`- ${agent.id}: ${agent.name} (${agent.type}) - ${agent.state}`);
      });
    });

  command
    .command("stats")
    .description("Show AI statistics")
    .action(() => {
      const sdk = AISDK.getInstance();
      const stats = sdk.getStatistics();
      console.log("AI Statistics:");
      console.log(`- Total Agents: ${stats.getTotalAgents()}`);
      console.log(`- Active Agents: ${stats.getActiveAgents()}`);
      console.log(`- Total Updates: ${stats.getTotalUpdates()}`);
      console.log(`- Average Update Time: ${stats.getAverageUpdateTime().toFixed(4)}ms`);
      console.log(`- Max Update Time: ${stats.getMaxUpdateTime().toFixed(4)}ms`);
      console.log(`- Min Update Time: ${stats.getMinUpdateTime().toFixed(4)}ms`);
      console.log(`- Behavior Tree Ticks: ${stats.getTotalBehaviorTreeTicks()}`);
      console.log(`- State Machine Updates: ${stats.getTotalStateMachineUpdates()}`);
      console.log(`- Utility AI Evaluations: ${stats.getTotalUtilityAIEvaluations()}`);
      console.log(`- GOAP Plans: ${stats.getTotalGOAPPlans()}`);
      console.log(`- Errors: ${stats.getErrors()}`);
      console.log(`- Warnings: ${stats.getWarnings()}`);
    });

  command
    .command("validate")
    .description("Validate AI configuration")
    .action(() => {
      const sdk = AISDK.getInstance();
      const validator = sdk.getValidator();
      const manager = AIManager.getInstance();
      const agents = manager.getAgents();

      let hasErrors = false;
      agents.forEach(agent => {
        const result = validator.validateAgent(agent);
        if (!result.isValid()) {
          hasErrors = true;
          console.log(`Agent ${agent.id} validation failed:`);
          result.getErrors().forEach(error => console.log(`  ERROR: ${error}`));
          result.getWarnings().forEach(warning => console.log(`  WARNING: ${warning}`));
        }
      });

      if (!hasErrors) {
        console.log("All agents validated successfully");
      }
    });

  command
    .command("logs")
    .description("Show AI logs")
    .option("-l, --level <level>", "Filter by log level (debug, info, warning, error)", "info")
    .action((options) => {
      const sdk = AISDK.getInstance();
      const logger = sdk.getLogger();
      const logs = logger.getLogs();

      const levelMap: Record<string, number> = {
        debug: 0,
        info: 1,
        warning: 2,
        error: 3
      };

      const minLevel = levelMap[options.level] ?? 1;
      const levelNames = ["debug", "info", "warning", "error"];

      logs
        .filter(log => log.level >= minLevel)
        .forEach(log => {
          const timestamp = new Date(log.timestamp).toISOString();
          const levelName = levelNames[log.level];
          console.log(`[${timestamp}] [${levelName.toUpperCase()}] ${log.message}`);
          if (log.context) {
            console.log(`  Context:`, log.context);
          }
        });
    });

  command
    .command("clear-logs")
    .description("Clear AI logs")
    .action(() => {
      const sdk = AISDK.getInstance();
      const logger = sdk.getLogger();
      logger.clearLogs();
      console.log("AI logs cleared");
    });

  command
    .command("reset-stats")
    .description("Reset AI statistics")
    .action(() => {
      const sdk = AISDK.getInstance();
      const stats = sdk.getStatistics();
      stats.reset();
      console.log("AI statistics reset");
    });

  command
    .command("settings")
    .description("Show AI settings")
    .action(() => {
      const sdk = AISDK.getInstance();
      const settings = sdk.getSettings();
      console.log("AI Settings:");
      console.log(`- Debug Mode: ${settings.isDebugMode()}`);
      console.log(`- Log Level: ${settings.getLogLevel()}`);
      console.log(`- Max Agents: ${settings.getMaxAgents()}`);
      console.log(`- Update Interval: ${settings.getUpdateInterval()}s`);
      console.log(`- Profiling Enabled: ${settings.isProfilingEnabled()}`);
      console.log(`- Validation Enabled: ${settings.isValidationEnabled()}`);
    });

  command
    .command("set-debug")
    .description("Enable or disable debug mode")
    .argument("<enabled>", "Enable debug mode (true/false)")
    .action((enabled) => {
      const sdk = AISDK.getInstance();
      const settings = sdk.getSettings();
      settings.setDebugMode(enabled === "true");
      console.log(`Debug mode ${enabled === "true" ? "enabled" : "disabled"}`);
    });

  command
    .command("set-log-level")
    .description("Set log level")
    .argument("<level>", "Log level (debug, info, warning, error, none)")
    .action((level) => {
      const sdk = AISDK.getInstance();
      const settings = sdk.getSettings();
      const levelMap: Record<string, number> = {
        debug: 0,
        info: 1,
        warning: 2,
        error: 3,
        none: 4
      };
      const logLevel = levelMap[level];
      if (logLevel !== undefined) {
        settings.setLogLevel(logLevel);
        console.log(`Log level set to ${level}`);
      } else {
        console.error(`Invalid log level: ${level}`);
      }
    });

  return command;
}
