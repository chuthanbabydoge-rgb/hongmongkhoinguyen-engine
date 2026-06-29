"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.networkCommand = void 0;
var commander_1 = require("commander");
var index_js_1 = require("../network/index.js");
exports.networkCommand = new commander_1.Command("network");
exports.networkCommand
    .description("Networking engine management commands");
exports.networkCommand
    .command("start")
    .description("Start networking (client or server)")
    .argument("<type>", "Type (client, server)")
    .argument("[address]", "Server address (for client)")
    .argument("[port]", "Port number")
    .action(function (type, address, port) { return __awaiter(void 0, void 0, void 0, function () {
    var manager, settings, serverPort, server, serverPort, client;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = index_js_1.NetworkManager.getInstance();
                settings = new index_js_1.NetworkSettings();
                if (!(type === "server")) return [3 /*break*/, 2];
                serverPort = port ? parseInt(port) : 7777;
                server = new index_js_1.NetworkServer(serverPort, settings);
                return [4 /*yield*/, server.start()];
            case 1:
                _a.sent();
                console.log("Network server started on port " + serverPort);
                return [3 /*break*/, 6];
            case 2:
                if (!(type === "client")) return [3 /*break*/, 5];
                serverPort = port ? parseInt(port) : 7777;
                if (!address) return [3 /*break*/, 4];
                client = new index_js_1.NetworkClient(address, serverPort, settings);
                return [4 /*yield*/, client.connect()];
            case 3:
                _a.sent();
                console.log("Network client connected to " + address + ":" + serverPort);
                _a.label = 4;
            case 4: return [3 /*break*/, 6];
            case 5:
                console.log("Usage: network start server [port] | network start client <address> [port]");
                _a.label = 6;
            case 6: return [2 /*return*/];
        }
    });
}); });
exports.networkCommand
    .command("stop")
    .description("Stop networking")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = index_js_1.NetworkManager.getInstance();
                return [4 /*yield*/, manager.shutdown()];
            case 1:
                _a.sent();
                console.log("Networking stopped");
                return [2 /*return*/];
        }
    });
}); });
exports.networkCommand
    .command("connect")
    .description("Connect to a server")
    .argument("<address>", "Server address")
    .argument("[port]", "Port number")
    .action(function (address, port) { return __awaiter(void 0, void 0, void 0, function () {
    var settings, serverPort, client;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                settings = new index_js_1.NetworkSettings();
                serverPort = port ? parseInt(port) : 7777;
                client = new index_js_1.NetworkClient(address, serverPort, settings);
                return [4 /*yield*/, client.connect()];
            case 1:
                _a.sent();
                console.log("Connected to " + address + ":" + serverPort);
                return [2 /*return*/];
        }
    });
}); });
exports.networkCommand
    .command("disconnect")
    .description("Disconnect from server")
    .action(function () { return __awaiter(void 0, void 0, void 0, function () {
    var manager, client;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                manager = index_js_1.NetworkManager.getInstance();
                client = manager.getClient();
                if (!client) return [3 /*break*/, 2];
                return [4 /*yield*/, client.disconnect()];
            case 1:
                _a.sent();
                console.log("Disconnected from server");
                return [3 /*break*/, 3];
            case 2:
                console.log("No client active");
                _a.label = 3;
            case 3: return [2 /*return*/];
        }
    });
}); });
exports.networkCommand
    .command("server")
    .description("Server management")
    .argument("<action>", "Action (start, stop, status)")
    .argument("[port]", "Port number")
    .action(function (action, port) { return __awaiter(void 0, void 0, void 0, function () {
    var settings, serverPort, server, manager, server, manager, server;
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0:
                settings = new index_js_1.NetworkSettings();
                serverPort = port ? parseInt(port) : 7777;
                if (!(action === "start")) return [3 /*break*/, 2];
                server = new index_js_1.NetworkServer(serverPort, settings);
                return [4 /*yield*/, server.start()];
            case 1:
                _a.sent();
                console.log("Server started on port " + serverPort);
                return [3 /*break*/, 7];
            case 2:
                if (!(action === "stop")) return [3 /*break*/, 6];
                manager = index_js_1.NetworkManager.getInstance();
                server = manager.getServer();
                if (!server) return [3 /*break*/, 4];
                return [4 /*yield*/, server.stop()];
            case 3:
                _a.sent();
                console.log("Server stopped");
                return [3 /*break*/, 5];
            case 4:
                console.log("No server running");
                _a.label = 5;
            case 5: return [3 /*break*/, 7];
            case 6:
                if (action === "status") {
                    manager = index_js_1.NetworkManager.getInstance();
                    server = manager.getServer();
                    if (server) {
                        console.log("Server Status:");
                        console.log("  Running: " + server.isRunning());
                        console.log("  Port: " + serverPort);
                        console.log("  Connections: " + server.getConnectionCount());
                        console.log("  Tick: " + server.getTick());
                    }
                    else {
                        console.log("No server running");
                    }
                }
                _a.label = 7;
            case 7: return [2 /*return*/];
        }
    });
}); });
exports.networkCommand
    .command("client")
    .description("Client management")
    .argument("<action>", "Action (status)")
    .action(function (action) {
    if (action === "status") {
        var manager = index_js_1.NetworkManager.getInstance();
        var client = manager.getClient();
        if (client) {
            console.log("Client Status:");
            console.log("  Connected: " + client.isConnected());
            console.log("  Latency: " + client.getLatency() + "ms");
        }
        else {
            console.log("No client active");
        }
    }
});
exports.networkCommand
    .command("stats")
    .description("Show network statistics")
    .action(function () {
    var manager = index_js_1.NetworkManager.getInstance();
    var server = manager.getServer();
    var client = manager.getClient();
    console.log("Network Statistics:");
    if (server) {
        var stats = server.getStatistics();
        console.log("  Server:");
        console.log("    Packets Sent: " + stats.getPacketsSent());
        console.log("    Packets Received: " + stats.getPacketsReceived());
        console.log("    Bytes Sent: " + stats.getBytesSent());
        console.log("    Bytes Received: " + stats.getBytesReceived());
        console.log("    RTT: " + stats.getRTT() + "ms");
        console.log("    Jitter: " + stats.getJitter() + "ms");
        console.log("    Packet Loss: " + stats.getPacketLoss() + "%");
    }
    if (client) {
        var stats = client.getStatistics();
        console.log("  Client:");
        console.log("    Packets Sent: " + stats.getPacketsSent());
        console.log("    Packets Received: " + stats.getPacketsReceived());
        console.log("    Bytes Sent: " + stats.getBytesSent());
        console.log("    Bytes Received: " + stats.getBytesReceived());
        console.log("    RTT: " + stats.getRTT() + "ms");
        console.log("    Jitter: " + stats.getJitter() + "ms");
        console.log("    Packet Loss: " + stats.getPacketLoss() + "%");
    }
});
exports.networkCommand
    .command("sessions")
    .description("List active sessions")
    .action(function () {
    var manager = index_js_1.NetworkManager.getInstance();
    var server = manager.getServer();
    if (server) {
        console.log("Active Sessions:");
        var connections = server.getConnectionCount();
        console.log("  Total Connections: " + connections);
    }
    else {
        console.log("No server running");
    }
});
exports.networkCommand
    .command("validate")
    .description("Validate network configuration")
    .action(function () {
    var validator = new index_js_1.NetworkValidator();
    var manager = index_js_1.NetworkManager.getInstance();
    var result = validator.validateManager(manager);
    console.log("Network Validation:");
    console.log("  Valid: " + result.valid);
    if (result.errors.length > 0) {
        console.log("  Errors:");
        for (var _i = 0, _a = result.errors; _i < _a.length; _i++) {
            var error = _a[_i];
            console.log("    - " + error);
        }
    }
    if (result.warnings.length > 0) {
        console.log("  Warnings:");
        for (var _b = 0, _c = result.warnings; _b < _c.length; _b++) {
            var warning = _c[_b];
            console.log("    - " + warning);
        }
    }
});
exports.networkCommand
    .command("replication")
    .description("Replication management")
    .argument("<action>", "Action (status, entities)")
    .action(function (action) {
    var manager = index_js_1.NetworkManager.getInstance();
    var server = manager.getServer();
    if (!server) {
        console.log("No server running");
        return;
    }
    if (action === "status") {
        console.log("Replication Status:");
        console.log("  Active");
    }
    else if (action === "entities") {
        console.log("Replicated Entities:");
    }
});
exports.networkCommand
    .command("snapshot")
    .description("Snapshot management")
    .argument("<action>", "Action (status, buffer)")
    .action(function (action) {
    var manager = index_js_1.NetworkManager.getInstance();
    var client = manager.getClient();
    if (!client) {
        console.log("No client active");
        return;
    }
    if (action === "status") {
        console.log("Snapshot Status:");
        console.log("  Active");
    }
    else if (action === "buffer") {
        console.log("Snapshot Buffer:");
        console.log("  Size: 0");
    }
});
exports.networkCommand
    .command("debug")
    .description("Debug mode control")
    .argument("<mode>", "Debug mode (enable, disable, list)")
    .action(function (mode) {
    var netDebugger = new index_js_1.NetworkDebugger();
    if (mode === "enable") {
        netDebugger.enable();
        console.log("Network debug mode enabled");
    }
    else if (mode === "disable") {
        netDebugger.disable();
        console.log("Network debug mode disabled");
    }
    else if (mode === "list") {
        console.log("Debug Modes:");
        console.log("  Enabled: " + netDebugger.isEnabled());
        console.log("  Active Modes: " + netDebugger.getModes().join(", "));
    }
});
exports.networkCommand
    .command("settings")
    .description("Network settings management")
    .argument("<action>", "Action (show, set)")
    .argument("[key]", "Setting key")
    .argument("[value]", "Setting value")
    .action(function (action, key, value) {
    var settings = new index_js_1.NetworkSettings();
    if (action === "show") {
        console.log("Network Settings:");
        console.log("  Tick Rate: " + settings.getTickRate());
        console.log("  Max Connections: " + settings.getMaxConnections());
        console.log("  Timeout: " + settings.getTimeout() + "ms");
        console.log("  Heartbeat Interval: " + settings.getHeartbeatInterval() + "ms");
        console.log("  Snapshot Rate: " + settings.getSnapshotRate());
        console.log("  Prediction Enabled: " + settings.isPredictionEnabled());
        console.log("  Interpolation Enabled: " + settings.isInterpolationEnabled());
        console.log("  Rollback Enabled: " + settings.isRollbackEnabled());
        console.log("  Compression Enabled: " + settings.isCompressionEnabled());
        console.log("  Encryption Enabled: " + settings.isEncryptionEnabled());
    }
    else if (action === "set" && key && value) {
        switch (key) {
            case "tickRate":
                settings.setTickRate(parseInt(value));
                break;
            case "maxConnections":
                settings.setMaxConnections(parseInt(value));
                break;
            case "timeout":
                settings.setTimeout(parseInt(value));
                break;
            case "heartbeatInterval":
                settings.setHeartbeatInterval(parseInt(value));
                break;
            case "snapshotRate":
                settings.setSnapshotRate(parseInt(value));
                break;
            case "enablePrediction":
                settings.setPredictionEnabled(value === "true");
                break;
            case "enableInterpolation":
                settings.setInterpolationEnabled(value === "true");
                break;
            case "enableRollback":
                settings.setRollbackEnabled(value === "true");
                break;
            case "enableCompression":
                settings.setCompressionEnabled(value === "true");
                break;
            case "enableEncryption":
                settings.setEncryptionEnabled(value === "true");
                break;
            default:
                console.log("Unknown setting: " + key);
                return;
        }
        console.log("Set " + key + " = " + value);
    }
});
