import { ServerRegistry } from "./ServerRegistry.js";
import { ServerContext } from "./ServerContext.js";
import { ServerStatistics } from "./ServerStatistics.js";
import { ServerProfiler } from "./ServerProfiler.js";
import { ServerValidator } from "./ServerValidator.js";
import { ServerLogger, LogLevel } from "./ServerLogger.js";

export class ServerManager {
  private static instance: ServerManager;
  private registry: ServerRegistry;
  private context: ServerContext;
  private statistics: ServerStatistics;
  private profiler: ServerProfiler;
  private validator: ServerValidator;
  private logger: ServerLogger;
  private initialized: boolean;

  private constructor() {
    this.registry = new ServerRegistry();
    this.context = new ServerContext();
    this.statistics = new ServerStatistics();
    this.profiler = new ServerProfiler();
    this.validator = new ServerValidator();
    this.logger = new ServerLogger();
    this.initialized = false;
  }

  static getInstance(): ServerManager {
    if (!ServerManager.instance) {
      ServerManager.instance = new ServerManager();
    }
    return ServerManager.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.logger.log(LogLevel.Info, "ServerManager initialized");
    this.initialized = true;
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.logger.log(LogLevel.Info, "ServerManager shutdown");
    this.initialized = false;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  getRegistry(): ServerRegistry {
    return this.registry;
  }

  getContext(): ServerContext {
    return this.context;
  }

  getStatistics(): ServerStatistics {
    return this.statistics;
  }

  getProfiler(): ServerProfiler {
    return this.profiler;
  }

  getValidator(): ServerValidator {
    return this.validator;
  }

  getLogger(): ServerLogger {
    return this.logger;
  }
}
