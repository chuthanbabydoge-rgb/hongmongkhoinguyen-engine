export class AISettings {
  debugMode: boolean;
  logLevel: LogLevel;
  maxAgents: number;
  updateInterval: number;
  enableProfiling: boolean;
  enableValidation: boolean;

  constructor() {
    this.debugMode = false;
    this.logLevel = LogLevel.Info;
    this.maxAgents = 1000;
    this.updateInterval = 0.016;
    this.enableProfiling = false;
    this.enableValidation = true;
  }

  setDebugMode(enabled: boolean): void {
    this.debugMode = enabled;
  }

  isDebugMode(): boolean {
    return this.debugMode;
  }

  setLogLevel(level: LogLevel): void {
    this.logLevel = level;
  }

  getLogLevel(): LogLevel {
    return this.logLevel;
  }

  setMaxAgents(max: number): void {
    this.maxAgents = Math.max(1, max);
  }

  getMaxAgents(): number {
    return this.maxAgents;
  }

  setUpdateInterval(interval: number): void {
    this.updateInterval = Math.max(0.001, interval);
  }

  getUpdateInterval(): number {
    return this.updateInterval;
  }

  setProfilingEnabled(enabled: boolean): void {
    this.enableProfiling = enabled;
  }

  isProfilingEnabled(): boolean {
    return this.enableProfiling;
  }

  setValidationEnabled(enabled: boolean): void {
    this.enableValidation = enabled;
  }

  isValidationEnabled(): boolean {
    return this.enableValidation;
  }

  clone(): AISettings {
    const clone = new AISettings();
    clone.debugMode = this.debugMode;
    clone.logLevel = this.logLevel;
    clone.maxAgents = this.maxAgents;
    clone.updateInterval = this.updateInterval;
    clone.enableProfiling = this.enableProfiling;
    clone.enableValidation = this.enableValidation;
    return clone;
  }
}

export enum LogLevel {
  Debug = 0,
  Info = 1,
  Warning = 2,
  Error = 3,
  None = 4
}
