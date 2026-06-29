import { ReplicationManager } from "./ReplicationManager.js";
import { ReplicationRegistry } from "./ReplicationRegistry.js";
import { ReplicationContext } from "./ReplicationContext.js";
import { ReplicationFactory } from "./ReplicationFactory.js";
import { ReplicationEntity } from "./ReplicationEntity.js";
import { ReplicationComponent } from "./ReplicationComponent.js";
import { ReplicationRule, ReplicationFrequency } from "./ReplicationRule.js";
import { ReplicationGroup } from "./ReplicationGroup.js";
import { ReplicationChannel, ReplicationChannelType } from "./ReplicationChannel.js";
import { ReplicationStatistics } from "./ReplicationStatistics.js";
import { ReplicationProfiler } from "./ReplicationProfiler.js";
import { ReplicationValidator } from "./ReplicationValidator.js";
import { ReplicationLogger, LogLevel } from "./ReplicationLogger.js";
import { EntityReplication } from "./EntityReplication.js";
import { ComponentReplication } from "./ComponentReplication.js";
import { TransformReplication } from "./TransformReplication.js";
import { StateReplication } from "./StateReplication.js";
import { Snapshot } from "./Snapshot.js";
import { SnapshotBuffer } from "./SnapshotBuffer.js";
import { SnapshotHistory } from "./SnapshotHistory.js";
import { DeltaCompression } from "./DeltaCompression.js";
import { InterestManager } from "./InterestManager.js";
import { VisibilityManager } from "./VisibilityManager.js";
import { RelevancySystem } from "./RelevancySystem.js";
import { LODReplication, LODLevel } from "./LODReplication.js";

export class ReplicationSDK {
  private static instance: ReplicationSDK;
  private manager: ReplicationManager;
  private initialized: boolean;

  private constructor() {
    this.manager = ReplicationManager.getInstance();
    this.initialized = false;
  }

  static getInstance(): ReplicationSDK {
    if (!ReplicationSDK.instance) {
      ReplicationSDK.instance = new ReplicationSDK();
    }
    return ReplicationSDK.instance;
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

  getManager(): ReplicationManager {
    return this.manager;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}

export {
  ReplicationManager,
  ReplicationRegistry,
  ReplicationContext,
  ReplicationFactory,
  ReplicationEntity,
  ReplicationComponent,
  ReplicationRule,
  ReplicationFrequency,
  ReplicationGroup,
  ReplicationChannel,
  ReplicationChannelType,
  ReplicationStatistics,
  ReplicationProfiler,
  ReplicationValidator,
  ReplicationLogger,
  LogLevel,
  EntityReplication,
  ComponentReplication,
  TransformReplication,
  StateReplication,
  Snapshot,
  SnapshotBuffer,
  SnapshotHistory,
  DeltaCompression,
  InterestManager,
  VisibilityManager,
  RelevancySystem,
  LODReplication,
  LODLevel
};
