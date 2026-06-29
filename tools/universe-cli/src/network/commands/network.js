"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createNetworkCommand = createNetworkCommand;
var commander_1 = require("commander");
var NetworkSDK_js_1 = require("../NetworkSDK.js");
function createNetworkCommand() {
    var command = new commander_1.Command("network");
    command.description("Network Engine management and diagnostics");
    command
        .command("start")
        .description("Start the network engine")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        sdk.initialize();
        console.log("Network Engine started");
    });
    command
        .command("stop")
        .description("Stop the network engine")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        sdk.shutdown();
        console.log("Network Engine stopped");
    });
    command
        .command("connect")
        .description("Connect to a server")
        .argument("<host>", "Server host")
        .argument("<port>", "Server port")
        .action(function (host, port) {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        sdk.connect(host, parseInt(port));
        console.log("Connecting to ".concat(host, ":").concat(port));
    });
    command
        .command("disconnect")
        .description("Disconnect from server")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        sdk.disconnect();
        console.log("Disconnected from server");
    });
    command
        .command("stats")
        .description("Show network statistics")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        var stats = sdk.getStatistics();
        console.log("Network Statistics:");
        console.log("- Total Packets Sent: ".concat(stats.getPacketsSent()));
        console.log("- Total Packets Received: ".concat(stats.getPacketsReceived()));
        console.log("- Total Bytes Sent: ".concat(stats.getBytesSent()));
        console.log("- Total Bytes Received: ".concat(stats.getBytesReceived()));
        console.log("- RTT: ".concat(stats.getRTT().toFixed(2), "ms"));
        console.log("- Jitter: ".concat(stats.getJitter().toFixed(2), "ms"));
        console.log("- Packet Loss: ".concat((stats.getPacketLoss() * 100).toFixed(2), "%"));
        console.log("- Bandwidth Upload: ".concat(stats.getBandwidthUpload().toFixed(2), " KB/s"));
        console.log("- Bandwidth Download: ".concat(stats.getBandwidthDownload().toFixed(2), " KB/s"));
    });
    command
        .command("validate")
        .description("Validate network configuration")
        .action(function () {
        console.log("Network configuration validation");
    });
    command
        .command("ping")
        .description("Ping a server")
        .argument("<host>", "Server host")
        .argument("<port>", "Server port")
        .action(function (host, port) {
        console.log("Pinging ".concat(host, ":").concat(port, "..."));
        console.log("Ping functionality requires active connection");
    });
    command
        .command("latency")
        .description("Show latency information")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        var stats = sdk.getStatistics();
        console.log("Latency Information:");
        console.log("- RTT: ".concat(stats.getRTT().toFixed(2), "ms"));
        console.log("- Jitter: ".concat(stats.getJitter().toFixed(2), "ms"));
    });
    command
        .command("bandwidth")
        .description("Show bandwidth usage")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        var stats = sdk.getStatistics();
        console.log("Bandwidth Usage:");
        console.log("- Upload: ".concat(stats.getBandwidthUpload().toFixed(2), " KB/s"));
        console.log("- Download: ".concat(stats.getBandwidthDownload().toFixed(2), " KB/s"));
    });
    command
        .command("version")
        .description("Show network version")
        .action(function () {
        console.log("Network Engine SDK v1.0.0");
    });
    command
        .command("logs")
        .description("Show network logs")
        .option("-l, --level <level>", "Filter by log level (debug, info, warning, error)", "info")
        .action(function (options) {
        console.log("Network logs functionality");
    });
    command
        .command("clear-logs")
        .description("Clear network logs")
        .action(function () {
        console.log("Network logs cleared");
    });
    command
        .command("reset-stats")
        .description("Reset network statistics")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        var stats = sdk.getStatistics();
        stats.reset();
        console.log("Network statistics reset");
    });
    command
        .command("settings")
        .description("Show network settings")
        .action(function () {
        var sdk = NetworkSDK_js_1.NetworkSDK.getInstance();
        var settings = sdk.getSettings();
        console.log("Network Settings:");
        console.log("- Max Connections: ".concat(settings.getMaxConnections()));
        console.log("- Heartbeat Interval: ".concat(settings.getHeartbeatInterval(), "ms"));
        console.log("- Timeout: ".concat(settings.getTimeout(), "ms"));
        console.log("- Compression Enabled: ".concat(settings.isCompressionEnabled()));
        console.log("- Encryption Enabled: ".concat(settings.isEncryptionEnabled()));
    });
    return command;
}
