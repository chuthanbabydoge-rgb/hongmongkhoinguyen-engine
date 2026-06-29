import { NetworkConfig } from "./Network.js";

export class NetworkSettings {
  private port = 7777;
  private maxConnections = 100;
  private tickRate = 30;
  private snapshotRate = 20;
  private enablePrediction = true;
  private enableInterpolation = true;
  private enableRollback = true;
  private enableCompression = true;
  private enableEncryption = false;
  private timeout = 30000;
  private heartbeatInterval = 1000;

  applyConfig(config: NetworkConfig): void {
    if (config.port !== undefined) this.port = config.port;
    if (config.maxConnections !== undefined) this.maxConnections = config.maxConnections;
    if (config.tickRate !== undefined) this.tickRate = config.tickRate;
    if (config.snapshotRate !== undefined) this.snapshotRate = config.snapshotRate;
    if (config.enablePrediction !== undefined) this.enablePrediction = config.enablePrediction;
    if (config.enableInterpolation !== undefined) this.enableInterpolation = config.enableInterpolation;
    if (config.enableRollback !== undefined) this.enableRollback = config.enableRollback;
    if (config.enableCompression !== undefined) this.enableCompression = config.enableCompression;
    if (config.enableEncryption !== undefined) this.enableEncryption = config.enableEncryption;
  }

  getPort(): number {
    return this.port;
  }

  setPort(port: number): void {
    this.port = port;
  }

  getMaxConnections(): number {
    return this.maxConnections;
  }

  setMaxConnections(max: number): void {
    this.maxConnections = max;
  }

  getTickRate(): number {
    return this.tickRate;
  }

  setTickRate(rate: number): void {
    this.tickRate = rate;
  }

  getSnapshotRate(): number {
    return this.snapshotRate;
  }

  setSnapshotRate(rate: number): void {
    this.snapshotRate = rate;
  }

  isPredictionEnabled(): boolean {
    return this.enablePrediction;
  }

  isInterpolationEnabled(): boolean {
    return this.enableInterpolation;
  }

  isRollbackEnabled(): boolean {
    return this.enableRollback;
  }

  isCompressionEnabled(): boolean {
    return this.enableCompression;
  }

  isEncryptionEnabled(): boolean {
    return this.enableEncryption;
  }

  setPredictionEnabled(enabled: boolean): void {
    this.enablePrediction = enabled;
  }

  setInterpolationEnabled(enabled: boolean): void {
    this.enableInterpolation = enabled;
  }

  setRollbackEnabled(enabled: boolean): void {
    this.enableRollback = enabled;
  }

  setCompressionEnabled(enabled: boolean): void {
    this.enableCompression = enabled;
  }

  setEncryptionEnabled(enabled: boolean): void {
    this.enableEncryption = enabled;
  }

  getTimeout(): number {
    return this.timeout;
  }

  setTimeout(timeout: number): void {
    this.timeout = timeout;
  }

  getHeartbeatInterval(): number {
    return this.heartbeatInterval;
  }

  setHeartbeatInterval(interval: number): void {
    this.heartbeatInterval = interval;
  }

  reset(): void {
    this.port = 7777;
    this.maxConnections = 100;
    this.tickRate = 30;
    this.snapshotRate = 20;
    this.enablePrediction = true;
    this.enableInterpolation = true;
    this.enableRollback = true;
    this.enableCompression = true;
    this.enableEncryption = false;
    this.timeout = 30000;
    this.heartbeatInterval = 1000;
  }
}
