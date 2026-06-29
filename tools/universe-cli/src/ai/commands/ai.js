"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAICommand = createAICommand;
var commander_1 = require("commander");
var AISDK_js_1 = require("../AISDK.js");
var AIManager_js_1 = require("../AIManager.js");
function createAICommand() {
    var command = new commander_1.Command("ai");
    command.description("AI Engine management and diagnostics");
    command
        .command("start")
        .description("Start the AI engine")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        sdk.initialize();
        console.log("AI Engine started");
    });
    command
        .command("stop")
        .description("Stop the AI engine")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        sdk.shutdown();
        console.log("AI Engine stopped");
    });
    command
        .command("list")
        .description("List all AI agents")
        .action(function () {
        var manager = AIManager_js_1.AIManager.getInstance();
        var agents = manager.getAgents();
        console.log("Total agents: ".concat(agents.length));
        agents.forEach(function (agent) {
            console.log("- ".concat(agent.id, ": ").concat(agent.name, " (").concat(agent.type, ") - ").concat(agent.state));
        });
    });
    command
        .command("stats")
        .description("Show AI statistics")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var stats = sdk.getStatistics();
        console.log("AI Statistics:");
        console.log("- Total Agents: ".concat(stats.getTotalAgents()));
        console.log("- Active Agents: ".concat(stats.getActiveAgents()));
        console.log("- Total Updates: ".concat(stats.getTotalUpdates()));
        console.log("- Average Update Time: ".concat(stats.getAverageUpdateTime().toFixed(4), "ms"));
        console.log("- Max Update Time: ".concat(stats.getMaxUpdateTime().toFixed(4), "ms"));
        console.log("- Min Update Time: ".concat(stats.getMinUpdateTime().toFixed(4), "ms"));
        console.log("- Behavior Tree Ticks: ".concat(stats.getTotalBehaviorTreeTicks()));
        console.log("- State Machine Updates: ".concat(stats.getTotalStateMachineUpdates()));
        console.log("- Utility AI Evaluations: ".concat(stats.getTotalUtilityAIEvaluations()));
        console.log("- GOAP Plans: ".concat(stats.getTotalGOAPPlans()));
        console.log("- Errors: ".concat(stats.getErrors()));
        console.log("- Warnings: ".concat(stats.getWarnings()));
    });
    command
        .command("validate")
        .description("Validate AI configuration")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var validator = sdk.getValidator();
        var manager = AIManager_js_1.AIManager.getInstance();
        var agents = manager.getAgents();
        var hasErrors = false;
        agents.forEach(function (agent) {
            var result = validator.validateAgent(agent);
            if (!result.isValid()) {
                hasErrors = true;
                console.log("Agent ".concat(agent.id, " validation failed:"));
                result.getErrors().forEach(function (error) { return console.log("  ERROR: ".concat(error)); });
                result.getWarnings().forEach(function (warning) { return console.log("  WARNING: ".concat(warning)); });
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
        .action(function (options) {
        var _a;
        var sdk = AISDK_js_1.AISDK.getInstance();
        var logger = sdk.getLogger();
        var logs = logger.getLogs();
        var levelMap = {
            debug: 0,
            info: 1,
            warning: 2,
            error: 3
        };
        var minLevel = (_a = levelMap[options.level]) !== null && _a !== void 0 ? _a : 1;
        var levelNames = ["debug", "info", "warning", "error"];
        logs
            .filter(function (log) { return log.level >= minLevel; })
            .forEach(function (log) {
            var timestamp = new Date(log.timestamp).toISOString();
            var levelName = levelNames[log.level];
            console.log("[".concat(timestamp, "] [").concat(levelName.toUpperCase(), "] ").concat(log.message));
            if (log.context) {
                console.log("  Context:", log.context);
            }
        });
    });
    command
        .command("clear-logs")
        .description("Clear AI logs")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var logger = sdk.getLogger();
        logger.clearLogs();
        console.log("AI logs cleared");
    });
    command
        .command("reset-stats")
        .description("Reset AI statistics")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var stats = sdk.getStatistics();
        stats.reset();
        console.log("AI statistics reset");
    });
    command
        .command("settings")
        .description("Show AI settings")
        .action(function () {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var settings = sdk.getSettings();
        console.log("AI Settings:");
        console.log("- Debug Mode: ".concat(settings.isDebugMode()));
        console.log("- Log Level: ".concat(settings.getLogLevel()));
        console.log("- Max Agents: ".concat(settings.getMaxAgents()));
        console.log("- Update Interval: ".concat(settings.getUpdateInterval(), "s"));
        console.log("- Profiling Enabled: ".concat(settings.isProfilingEnabled()));
        console.log("- Validation Enabled: ".concat(settings.isValidationEnabled()));
    });
    command
        .command("set-debug")
        .description("Enable or disable debug mode")
        .argument("<enabled>", "Enable debug mode (true/false)")
        .action(function (enabled) {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var settings = sdk.getSettings();
        settings.setDebugMode(enabled === "true");
        console.log("Debug mode ".concat(enabled === "true" ? "enabled" : "disabled"));
    });
    command
        .command("set-log-level")
        .description("Set log level")
        .argument("<level>", "Log level (debug, info, warning, error, none)")
        .action(function (level) {
        var sdk = AISDK_js_1.AISDK.getInstance();
        var settings = sdk.getSettings();
        var levelMap = {
            debug: 0,
            info: 1,
            warning: 2,
            error: 3,
            none: 4
        };
        var logLevel = levelMap[level];
        if (logLevel !== undefined) {
            settings.setLogLevel(logLevel);
            console.log("Log level set to ".concat(level));
        }
        else {
            console.error("Invalid log level: ".concat(level));
        }
    });
    return command;
}
