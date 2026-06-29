import { NetworkConfig } from "./Network.js";
import { NetworkManager } from "./NetworkManager.js";
import { NetworkClient } from "./NetworkClient.js";
import { NetworkServer } from "./NetworkServer.js";
import { NetworkSettings } from "./NetworkSettings.js";

export class NetworkContext {
  private static instance: NetworkContext;
  private manager: NetworkManager;
  private settings: NetworkSettings;
  private config: NetworkConfig;

  private constructor() {
    this.settings = new NetworkSettings();
    this.manager = NetworkManager.getInstance();
    this.config = {
      mode: "single-player" as any,
      role: "none" as any
    };
  }

  static getInstance(): NetworkContext {
    if (!NetworkContext.instance) {
      NetworkContext.instance = new NetworkContext();
    }
    return NetworkContext.instance;
  }

  getManager(): NetworkManager {
    return this.manager;
  }

  getSettings(): NetworkSettings {
    return this.settings;
  }

  getConfig(): NetworkConfig {
    return this.config;
  }

  setConfig(config: NetworkConfig): void {
    this.config = config;
  }

  getClient(): NetworkClient | null {
    return this.manager.getClient();
  }

  getServer(): NetworkServer | null {
    return this.manager.getServer();
  }
}
