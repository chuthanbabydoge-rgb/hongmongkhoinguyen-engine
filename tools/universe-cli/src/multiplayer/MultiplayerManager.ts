import { MultiplayerRegistry } from "./MultiplayerRegistry.js";
import { MultiplayerContext } from "./MultiplayerContext.js";
import { MultiplayerStatistics } from "./MultiplayerStatistics.js";
import { MultiplayerProfiler } from "./MultiplayerProfiler.js";
import { MultiplayerValidator } from "./MultiplayerValidator.js";
import { MultiplayerLogger, LogLevel } from "./MultiplayerLogger.js";

export class MultiplayerManager {
  private static instance: MultiplayerManager;
  private registry: MultiplayerRegistry;
  private context: MultiplayerContext;
  private statistics: MultiplayerStatistics;
  private profiler: MultiplayerProfiler;
  private validator: MultiplayerValidator;
  private logger: MultiplayerLogger;
  private initialized: boolean;

  private constructor() {
    this.registry = new MultiplayerRegistry();
    this.context = new MultiplayerContext();
    this.statistics = new MultiplayerStatistics();
    this.profiler = new MultiplayerProfiler();
    this.validator = new MultiplayerValidator();
    this.logger = new MultiplayerLogger();
    this.initialized = false;
  }

  static getInstance(): MultiplayerManager {
    if (!MultiplayerManager.instance) {
      MultiplayerManager.instance = new MultiplayerManager();
    }
    return MultiplayerManager.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.logger.log(LogLevel.Info, "MultiplayerManager initialized");
    this.initialized = true;
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.logger.log(LogLevel.Info, "MultiplayerManager shutdown");
    this.initialized = false;
  }

  isInitialized(): boolean {
    return this.initialized;
  }

  getRegistry(): MultiplayerRegistry {
    return this.registry;
  }

  getContext(): MultiplayerContext {
    return this.context;
  }

  getStatistics(): MultiplayerStatistics {
    return this.statistics;
  }

  getProfiler(): MultiplayerProfiler {
    return this.profiler;
  }

  getValidator(): MultiplayerValidator {
    return this.validator;
  }

  getLogger(): MultiplayerLogger {
    return this.logger;
  }
}
