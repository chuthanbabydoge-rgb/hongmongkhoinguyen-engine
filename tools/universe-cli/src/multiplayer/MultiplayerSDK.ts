import { MultiplayerManager } from "./MultiplayerManager.js";
import { MultiplayerRegistry } from "./MultiplayerRegistry.js";
import { MultiplayerContext } from "./MultiplayerContext.js";
import { Client, ClientState } from "./Client.js";
import { Server, ServerState } from "./Server.js";
import { Host } from "./Host.js";
import { AuthorityManager, AuthorityMode } from "./AuthorityManager.js";
import { OwnershipManager } from "./OwnershipManager.js";
import { RPCManager, RPCCall } from "./RPCManager.js";
import { RPCRegistry } from "./RPCRegistry.js";
import { RPCSerializer } from "./RPCSerializer.js";
import { PredictionManager } from "./PredictionManager.js";
import { RollbackManager } from "./RollbackManager.js";
import { LagCompensation } from "./LagCompensation.js";
import { TickSynchronizer } from "./TickSynchronizer.js";
import { StateSynchronizer } from "./StateSynchronizer.js";
import { NetworkClock } from "./NetworkClock.js";
import { CommandBuffer, Command } from "./CommandBuffer.js";
import { InputBuffer, Input } from "./InputBuffer.js";
import { ReplayBuffer, ReplayFrame } from "./ReplayBuffer.js";
import { InterestGroup } from "./InterestGroup.js";
import { GameplayReplication } from "./GameplayReplication.js";
import { MultiplayerStatistics } from "./MultiplayerStatistics.js";
import { MultiplayerProfiler, ProfileData } from "./MultiplayerProfiler.js";
import { MultiplayerValidator, ValidationResult } from "./MultiplayerValidator.js";
import { MultiplayerLogger, LogLevel } from "./MultiplayerLogger.js";

export class MultiplayerSDK {
  private static instance: MultiplayerSDK;
  private manager: MultiplayerManager;
  private initialized: boolean;

  private constructor() {
    this.manager = MultiplayerManager.getInstance();
    this.initialized = false;
  }

  static getInstance(): MultiplayerSDK {
    if (!MultiplayerSDK.instance) {
      MultiplayerSDK.instance = new MultiplayerSDK();
    }
    return MultiplayerSDK.instance;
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

  isInitialized(): boolean {
    return this.initialized;
  }

  getManager(): MultiplayerManager {
    return this.manager;
  }
}

export {
  MultiplayerManager,
  MultiplayerRegistry,
  MultiplayerContext,
  Client,
  ClientState,
  Server,
  ServerState,
  Host,
  AuthorityManager,
  AuthorityMode,
  OwnershipManager,
  RPCManager,
  RPCCall,
  RPCRegistry,
  RPCSerializer,
  PredictionManager,
  RollbackManager,
  LagCompensation,
  TickSynchronizer,
  StateSynchronizer,
  NetworkClock,
  CommandBuffer,
  Command,
  InputBuffer,
  Input,
  ReplayBuffer,
  ReplayFrame,
  InterestGroup,
  GameplayReplication,
  MultiplayerStatistics,
  MultiplayerProfiler,
  ProfileData,
  MultiplayerValidator,
  ValidationResult,
  MultiplayerLogger,
  LogLevel
};
