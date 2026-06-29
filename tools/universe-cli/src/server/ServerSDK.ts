import { ServerManager } from "./ServerManager.js";
import { ServerRegistry } from "./ServerRegistry.js";
import { ServerContext } from "./ServerContext.js";
import { Server, ServerType, ServerStatus } from "./Server.js";
import { DedicatedServer } from "./DedicatedServer.js";
import { LoginServer } from "./LoginServer.js";
import { GatewayServer } from "./GatewayServer.js";
import { WorldServer } from "./WorldServer.js";
import { ZoneServer } from "./ZoneServer.js";
import { InstanceServer } from "./InstanceServer.js";
import { MatchServer } from "./MatchServer.js";
import { ClusterManager } from "./ClusterManager.js";
import { ServerNode } from "./ServerNode.js";
import { LoadBalancer, LoadBalanceStrategy } from "./LoadBalancer.js";
import { PersistenceManager } from "./PersistenceManager.js";
import { SaveManager } from "./SaveManager.js";
import { DatabaseSync } from "./DatabaseSync.js";
import { ServerStatistics } from "./ServerStatistics.js";
import { ServerProfiler } from "./ServerProfiler.js";
import { ServerValidator } from "./ServerValidator.js";
import { ServerLogger, LogLevel } from "./ServerLogger.js";

export class ServerSDK {
  private static instance: ServerSDK;
  private manager: ServerManager;
  private initialized: boolean;

  private constructor() {
    this.manager = ServerManager.getInstance();
    this.initialized = false;
  }

  static getInstance(): ServerSDK {
    if (!ServerSDK.instance) {
      ServerSDK.instance = new ServerSDK();
    }
    return ServerSDK.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.manager.initialize();
    this.initialized = true;
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.manager.shutdown();
    this.initialized = false;
  }

  getManager(): ServerManager {
    return this.manager;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}

export {
  ServerManager,
  ServerRegistry,
  ServerContext,
  Server,
  ServerType,
  ServerStatus,
  DedicatedServer,
  LoginServer,
  GatewayServer,
  WorldServer,
  ZoneServer,
  InstanceServer,
  MatchServer,
  ClusterManager,
  ServerNode,
  LoadBalancer,
  LoadBalanceStrategy,
  PersistenceManager,
  SaveManager,
  DatabaseSync,
  ServerStatistics,
  ServerProfiler,
  ServerValidator,
  ServerLogger,
  LogLevel
};
