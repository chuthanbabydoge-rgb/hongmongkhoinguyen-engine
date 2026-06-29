import { EventEmitter } from "events";
import { NetworkConfig, NetworkMode, NetworkRole, NetworkState } from "./Network.js";
import { NetworkClient } from "./NetworkClient.js";
import { NetworkServer } from "./NetworkServer.js";
import { NetworkWorld } from "./NetworkWorld.js";
import { NetworkSettings } from "./NetworkSettings.js";
import { NetworkLogger } from "./NetworkLogger.js";
import { NetworkStatistics } from "./NetworkStatistics.js";

export class NetworkManager extends EventEmitter {
  private static instance: NetworkManager;
  private client: NetworkClient | null = null;
  private server: NetworkServer | null = null;
  private worlds = new Map<string, NetworkWorld>();
  private settings: NetworkSettings;
  private logger: NetworkLogger;
  private statistics: NetworkStatistics;
  private initialized = false;
  private state = NetworkState.Disconnected;

  private constructor() {
    super();
    this.settings = new NetworkSettings();
    this.logger = new NetworkLogger();
    this.statistics = new NetworkStatistics();
  }

  static getInstance(): NetworkManager {
    if (!NetworkManager.instance) {
      NetworkManager.instance = new NetworkManager();
    }
    return NetworkManager.instance;
  }

  async initialize(config: NetworkConfig): Promise<void> {
    if (this.initialized) {
      this.logger.warn("NetworkManager already initialized");
      return;
    }

    this.logger.info("Initializing NetworkManager", config);
    this.settings.applyConfig(config);

    if (config.mode === NetworkMode.SinglePlayer) {
      this.state = NetworkState.Connected;
      this.emit("connected");
    } else if (config.mode === NetworkMode.Multiplayer || config.mode === NetworkMode.ListenServer) {
      if (config.role === NetworkRole.Host) {
        await this.startServer(config.port || 7777);
        await this.connect("localhost", config.port || 7777);
      } else if (config.role === NetworkRole.Client) {
        await this.connect(config.host || "localhost", config.port || 7777);
      } else if (config.role === NetworkRole.Server) {
        await this.startServer(config.port || 7777);
      }
    } else if (config.mode === NetworkMode.DedicatedServer || config.mode === NetworkMode.MMOServer) {
      await this.startServer(config.port || 7777);
    }

    this.initialized = true;
    this.logger.info("NetworkManager initialized");
  }

  async shutdown(): Promise<void> {
    if (!this.initialized) {
      return;
    }

    this.logger.info("Shutting down NetworkManager");

    if (this.client) {
      await this.client.disconnect();
      this.client = null;
    }

    if (this.server) {
      await this.server.stop();
      this.server = null;
    }

    this.worlds.clear();
    this.initialized = false;
    this.state = NetworkState.Disconnected;
    this.emit("disconnected");

    this.logger.info("NetworkManager shutdown complete");
  }

  async startServer(port: number): Promise<void> {
    if (this.server) {
      throw new Error("Server already running");
    }

    this.logger.info(`Starting server on port ${port}`);
    this.server = new NetworkServer(port, this.settings);
    await this.server.start();
    this.state = NetworkState.Connected;
    this.emit("serverStarted", { port });
  }

  async stopServer(): Promise<void> {
    if (!this.server) {
      return;
    }

    this.logger.info("Stopping server");
    await this.server.stop();
    this.server = null;
    this.state = NetworkState.Disconnected;
    this.emit("serverStopped");
  }

  async connect(host: string, port: number): Promise<void> {
    if (this.client) {
      throw new Error("Already connected");
    }

    this.logger.info(`Connecting to ${host}:${port}`);
    this.state = NetworkState.Connecting;
    this.client = new NetworkClient(host, port, this.settings);

    this.client.on("connected", () => {
      this.state = NetworkState.Connected;
      this.emit("connected");
    });

    this.client.on("disconnected", () => {
      this.state = NetworkState.Disconnected;
      this.client = null;
      this.emit("disconnected");
    });

    this.client.on("error", (error) => {
      this.state = NetworkState.Error;
      this.emit("error", error);
    });

    await this.client.connect();
  }

  async disconnect(): Promise<void> {
    if (this.client) {
      await this.client.disconnect();
      this.client = null;
    }
    this.state = NetworkState.Disconnected;
    this.emit("disconnected");
  }

  createWorld(id: string): NetworkWorld {
    const world = new NetworkWorld(id, this.settings);
    this.worlds.set(id, world);
    this.logger.info(`Created network world: ${id}`);
    return world;
  }

  getWorld(id: string): NetworkWorld | undefined {
    return this.worlds.get(id);
  }

  destroyWorld(id: string): void {
    const world = this.worlds.get(id);
    if (world) {
      world.destroy();
      this.worlds.delete(id);
      this.logger.info(`Destroyed network world: ${id}`);
    }
  }

  getClient(): NetworkClient | null {
    return this.client;
  }

  getServer(): NetworkServer | null {
    return this.server;
  }

  getState(): NetworkState {
    return this.state;
  }

  getStatistics(): NetworkStatistics {
    return this.statistics;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}
