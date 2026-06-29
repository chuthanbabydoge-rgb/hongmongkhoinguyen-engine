import { Command } from "commander";
import { NetworkManager, NetworkClient, NetworkServer, NetworkSettings, NetworkStatistics, NetworkDebugger, NetworkValidator } from "../network/index.js";

export const networkCommand = new Command("network");

networkCommand
  .description("Networking engine management commands");

networkCommand
  .command("start")
  .description("Start networking (client or server)")
  .argument("<type>", "Type (client, server)")
  .argument("[address]", "Server address (for client)")
  .argument("[port]", "Port number")
  .action(async (type, address, port) => {
    const manager = NetworkManager.getInstance();
    const settings = new NetworkSettings();
    
    if (type === "server") {
      const serverPort = port ? parseInt(port) : 7777;
      const server = new NetworkServer(serverPort, settings);
      await server.start();
      console.log("Network server started on port " + serverPort);
    } else if (type === "client") {
      const serverPort = port ? parseInt(port) : 7777;
      if (address) {
        const client = new NetworkClient(address, serverPort, settings);
        await client.connect();
        console.log("Network client connected to " + address + ":" + serverPort);
      }
    } else {
      console.log("Usage: network start server [port] | network start client <address> [port]");
    }
  });

networkCommand
  .command("stop")
  .description("Stop networking")
  .action(async () => {
    const manager = NetworkManager.getInstance();
    await manager.shutdown();
    console.log("Networking stopped");
  });

networkCommand
  .command("connect")
  .description("Connect to a server")
  .argument("<address>", "Server address")
  .argument("[port]", "Port number")
  .action(async (address, port) => {
    const settings = new NetworkSettings();
    const serverPort = port ? parseInt(port) : 7777;
    const client = new NetworkClient(address, serverPort, settings);
    await client.connect();
    console.log("Connected to " + address + ":" + serverPort);
  });

networkCommand
  .command("disconnect")
  .description("Disconnect from server")
  .action(async () => {
    const manager = NetworkManager.getInstance();
    const client = manager.getClient();
    if (client) {
      await client.disconnect();
      console.log("Disconnected from server");
    } else {
      console.log("No client active");
    }
  });

networkCommand
  .command("server")
  .description("Server management")
  .argument("<action>", "Action (start, stop, status)")
  .argument("[port]", "Port number")
  .action(async (action, port) => {
    const settings = new NetworkSettings();
    const serverPort = port ? parseInt(port) : 7777;
    
    if (action === "start") {
      const server = new NetworkServer(serverPort, settings);
      await server.start();
      console.log("Server started on port " + serverPort);
    } else if (action === "stop") {
      const manager = NetworkManager.getInstance();
      const server = manager.getServer();
      if (server) {
        await server.stop();
        console.log("Server stopped");
      } else {
        console.log("No server running");
      }
    } else if (action === "status") {
      const manager = NetworkManager.getInstance();
      const server = manager.getServer();
      if (server) {
        console.log("Server Status:");
        console.log("  Running: " + server.isRunning());
        console.log("  Port: " + serverPort);
        console.log("  Connections: " + server.getConnectionCount());
        console.log("  Tick: " + server.getTick());
      } else {
        console.log("No server running");
      }
    }
  });

networkCommand
  .command("client")
  .description("Client management")
  .argument("<action>", "Action (status)")
  .action((action) => {
    if (action === "status") {
      const manager = NetworkManager.getInstance();
      const client = manager.getClient();
      if (client) {
        console.log("Client Status:");
        console.log("  Connected: " + client.isConnected());
        console.log("  Latency: " + client.getLatency() + "ms");
      } else {
        console.log("No client active");
      }
    }
  });

networkCommand
  .command("stats")
  .description("Show network statistics")
  .action(() => {
    const manager = NetworkManager.getInstance();
    const server = manager.getServer();
    const client = manager.getClient();
    
    console.log("Network Statistics:");
    
    if (server) {
      const stats = server.getStatistics();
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
      const stats = client.getStatistics();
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

networkCommand
  .command("sessions")
  .description("List active sessions")
  .action(() => {
    const manager = NetworkManager.getInstance();
    const server = manager.getServer();
    
    if (server) {
      console.log("Active Sessions:");
      const connections = server.getConnectionCount();
      console.log("  Total Connections: " + connections);
    } else {
      console.log("No server running");
    }
  });

networkCommand
  .command("validate")
  .description("Validate network configuration")
  .action(() => {
    const validator = new NetworkValidator();
    const manager = NetworkManager.getInstance();
    const result = validator.validateManager(manager);
    
    console.log("Network Validation:");
    console.log("  Valid: " + result.valid);
    if (result.errors.length > 0) {
      console.log("  Errors:");
      for (const error of result.errors) {
        console.log("    - " + error);
      }
    }
    if (result.warnings.length > 0) {
      console.log("  Warnings:");
      for (const warning of result.warnings) {
        console.log("    - " + warning);
      }
    }
  });

networkCommand
  .command("replication")
  .description("Replication management")
  .argument("<action>", "Action (status, entities)")
  .action((action) => {
    const manager = NetworkManager.getInstance();
    const server = manager.getServer();
    
    if (!server) {
      console.log("No server running");
      return;
    }
    
    if (action === "status") {
      console.log("Replication Status:");
      console.log("  Active");
    } else if (action === "entities") {
      console.log("Replicated Entities:");
    }
  });

networkCommand
  .command("snapshot")
  .description("Snapshot management")
  .argument("<action>", "Action (status, buffer)")
  .action((action) => {
    const manager = NetworkManager.getInstance();
    const client = manager.getClient();
    
    if (!client) {
      console.log("No client active");
      return;
    }
    
    if (action === "status") {
      console.log("Snapshot Status:");
      console.log("  Active");
    } else if (action === "buffer") {
      console.log("Snapshot Buffer:");
      console.log("  Size: 0");
    }
  });

networkCommand
  .command("debug")
  .description("Debug mode control")
  .argument("<mode>", "Debug mode (enable, disable, list)")
  .action((mode) => {
    const netDebugger = new NetworkDebugger();
    if (mode === "enable") {
      netDebugger.enable();
      console.log("Network debug mode enabled");
    } else if (mode === "disable") {
      netDebugger.disable();
      console.log("Network debug mode disabled");
    } else if (mode === "list") {
      console.log("Debug Modes:");
      console.log("  Enabled: " + netDebugger.isEnabled());
      console.log("  Active Modes: " + netDebugger.getModes().join(", "));
    }
  });

networkCommand
  .command("settings")
  .description("Network settings management")
  .argument("<action>", "Action (show, set)")
  .argument("[key]", "Setting key")
  .argument("[value]", "Setting value")
  .action((action, key, value) => {
    const settings = new NetworkSettings();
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
    } else if (action === "set" && key && value) {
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
