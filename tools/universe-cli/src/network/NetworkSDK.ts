import { NetworkManager } from "./NetworkManager.js";
import { NetworkClient } from "./NetworkClient.js";
import { NetworkServer } from "./NetworkServer.js";
import { NetworkWorld } from "./NetworkWorld.js";
import { NetworkEntity } from "./NetworkEntity.js";
import { NetworkComponent, ComponentType } from "./NetworkComponent.js";
import { Connection } from "./Connection.js";
import { NetworkSession } from "./NetworkSession.js";
import { Packet, PacketBuilder, PacketType } from "./Packet.js";
import { PacketSerializer } from "./PacketSerializer.js";
import { PacketCompressor } from "./PacketCompressor.js";
import { PacketEncryption } from "./PacketEncryption.js";
import { Transport } from "./Transport.js";
import { TCPTransport } from "./TCPTransport.js";
import { UDPTransport } from "./UDPTransport.js";
import { WebSocketTransport } from "./WebSocketTransport.js";
import { RPCManager } from "./RPCManager.js";
import { ReplicationManager } from "./ReplicationManager.js";
import { ReplicatedField, FieldType } from "./Replication.js";
import { Snapshot } from "./Snapshot.js";
import { SnapshotBuffer } from "./SnapshotBuffer.js";
import { SnapshotInterpolation as SnapshotInterpolationClass } from "./SnapshotInterpolation.js";
import { Prediction } from "./Prediction.js";
import { Rollback } from "./Rollback.js";
import { LagCompensation } from "./LagCompensation.js";
import { InterestManager, InterestType } from "./InterestManager.js";
import { VisibilityManager } from "./VisibilityManager.js";
import { Ownership } from "./Ownership.js";
import { AuthorityMode } from "./Authority.js";
import { NetworkTime } from "./NetworkTime.js";
import { TickSynchronizer } from "./TickSynchronizer.js";
import { ChannelType } from "./Channel.js";
import { Reliability } from "./Reliability.js";
import { BandwidthManager } from "./BandwidthManager.js";
import { Compression } from "./Compression.js";
import { Heartbeat } from "./Heartbeat.js";
import { NetworkDebugger } from "./NetworkDebugger.js";
import { NetworkStatistics } from "./NetworkStatistics.js";
import { NetworkSettings } from "./NetworkSettings.js";
import { NetworkFactory } from "./NetworkFactory.js";
import { NetworkRegistry } from "./NetworkRegistry.js";
import { NetworkValidator } from "./NetworkValidator.js";
import { NetworkLogger, LogLevel } from "./NetworkLogger.js";
import { NetworkConfig, NetworkMode, NetworkRole, NetworkState } from "./Network.js";
import { NetworkAPI } from "./NetworkAPI.js";
import { NetworkContext } from "./NetworkContext.js";

export class NetworkSDK {
  private static instance: NetworkSDK;
  private manager: NetworkManager;
  private statistics: NetworkStatistics;
  private settings: NetworkSettings;
  private validator: NetworkValidator;
  private logger: NetworkLogger;
  private initialized: boolean;

  private constructor() {
    this.manager = NetworkManager.getInstance();
    this.statistics = new NetworkStatistics();
    this.settings = new NetworkSettings();
    this.validator = new NetworkValidator();
    this.logger = new NetworkLogger();
    this.initialized = false;
  }

  static getInstance(): NetworkSDK {
    if (!NetworkSDK.instance) {
      NetworkSDK.instance = new NetworkSDK();
    }
    return NetworkSDK.instance;
  }

  initialize(): void {
    if (this.initialized) {
      return;
    }
    this.initialized = true;
  }

  shutdown(): void {
    if (!this.initialized) {
      return;
    }
    this.initialized = false;
  }

  connect(host: string, port: number): void {
    this.manager.connect(host, port);
  }

  disconnect(): void {
    this.manager.disconnect();
  }

  getManager(): NetworkManager {
    return this.manager;
  }

  getStatistics(): NetworkStatistics {
    return this.statistics;
  }

  getSettings(): NetworkSettings {
    return this.settings;
  }

  getValidator(): NetworkValidator {
    return this.validator;
  }

  getLogger(): NetworkLogger {
    return this.logger;
  }

  isInitialized(): boolean {
    return this.initialized;
  }
}

export {
  NetworkManager,
  NetworkClient,
  NetworkServer,
  NetworkWorld,
  NetworkEntity,
  NetworkComponent,
  ComponentType,
  Connection,
  NetworkSession,
  NetworkConfig,
  NetworkMode,
  NetworkRole,
  NetworkState,
  NetworkAPI,
  NetworkContext,
  Packet,
  PacketBuilder,
  PacketType,
  PacketSerializer,
  PacketCompressor,
  PacketEncryption,
  Transport,
  TCPTransport,
  UDPTransport,
  WebSocketTransport,
  RPCManager,
  ReplicationManager,
  ReplicatedField,
  FieldType,
  Snapshot,
  SnapshotBuffer,
  SnapshotInterpolationClass,
  Prediction,
  Rollback,
  LagCompensation,
  InterestManager,
  VisibilityManager,
  InterestType,
  Ownership,
  AuthorityMode,
  NetworkTime,
  TickSynchronizer,
  ChannelType,
  Reliability,
  BandwidthManager,
  Compression,
  Heartbeat,
  NetworkDebugger,
  NetworkStatistics,
  NetworkSettings,
  NetworkFactory,
  NetworkRegistry,
  NetworkValidator,
  NetworkLogger,
  LogLevel
};
