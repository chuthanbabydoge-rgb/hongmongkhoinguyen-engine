import { ReplicationRegistry } from "./ReplicationRegistry.js";
import { ReplicationContext } from "./ReplicationContext.js";
import { ReplicationFactory } from "./ReplicationFactory.js";
import { ReplicationStatistics } from "./ReplicationStatistics.js";
import { ReplicationProfiler } from "./ReplicationProfiler.js";
import { ReplicationValidator } from "./ReplicationValidator.js";
import { ReplicationLogger } from "./ReplicationLogger.js";

export class ReplicationManager {
  private static instance: ReplicationManager;
  private registry: ReplicationRegistry;
  private context: ReplicationContext;
  private factory: ReplicationFactory;
  private statistics: ReplicationStatistics;
  private profiler: ReplicationProfiler;
  private validator: ReplicationValidator;
  private logger: ReplicationLogger;
  private initialized: boolean;

  private constructor() {
    this.registry = new ReplicationRegistry();
    this.context = new ReplicationContext();
    this.factory = new ReplicationFactory();
    this.statistics = new ReplicationStatistics();
    this.profiler = new ReplicationProfiler();
    this.validator = new ReplicationValidator();
    this.logger = new ReplicationLogger();
    this.initialized = false;
  }

  static getInstance(): ReplicationManager {
    if (!ReplicationManager.instance) {
      ReplicationManager.instance = new ReplicationManager();
    }
    return ReplicationManager.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
    this.logger.info("ReplicationManager initialized");
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.initialized = false;
    this.registry.clear();
    this.logger.info("ReplicationManager shutdown");
  }

  getRegistry(): ReplicationRegistry {
    return this.registry;
  }

  getContext(): ReplicationContext {
    return this.context;
  }

  getFactory(): ReplicationFactory {
    return this.factory;
  }

  getStatistics(): ReplicationStatistics {
    return this.statistics;
  }

  getProfiler(): ReplicationProfiler {
    return this.profiler;
  }

  getValidator(): ReplicationValidator {
    return this.validator;
  }

  getLogger(): ReplicationLogger {
    return this.logger;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}
