import { LogLevel } from "./AISettings.js";

export class AILogger {
  enabled: boolean;
  logLevel: LogLevel;
  logs: LogEntry[];

  constructor() {
    this.enabled = true;
    this.logLevel = LogLevel.Info;
    this.logs = [];
  }

  debug(message: string, context?: any): void {
    if (!this.enabled || this.logLevel > LogLevel.Debug) {
      return;
    }

    this.log(LogLevel.Debug, message, context);
  }

  info(message: string, context?: any): void {
    if (!this.enabled || this.logLevel > LogLevel.Info) {
      return;
    }

    this.log(LogLevel.Info, message, context);
  }

  warning(message: string, context?: any): void {
    if (!this.enabled || this.logLevel > LogLevel.Warning) {
      return;
    }

    this.log(LogLevel.Warning, message, context);
  }

  error(message: string, context?: any): void {
    if (!this.enabled || this.logLevel > LogLevel.Error) {
      return;
    }

    this.log(LogLevel.Error, message, context);
  }

  private log(level: LogLevel, message: string, context?: any): void {
    const entry = new LogEntry(level, message, context, Date.now());
    this.logs.push(entry);

    if (this.logs.length > 1000) {
      this.logs.shift();
    }
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter(log => log.level === level);
  }

  clearLogs(): void {
    this.logs = [];
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setLogLevel(level: LogLevel): void {
    this.logLevel = level;
  }

  getLogLevel(): LogLevel {
    return this.logLevel;
  }

  clone(): AILogger {
    const clone = new AILogger();
    clone.enabled = this.enabled;
    clone.logLevel = this.logLevel;
    clone.logs = this.logs.map(log => log.clone());
    return clone;
  }
}

export class LogEntry {
  level: LogLevel;
  message: string;
  context: any;
  timestamp: number;

  constructor(level: LogLevel, message: string, context: any, timestamp: number) {
    this.level = level;
    this.message = message;
    this.context = context;
    this.timestamp = timestamp;
  }

  clone(): LogEntry {
    return new LogEntry(this.level, this.message, this.context, this.timestamp);
  }
}
