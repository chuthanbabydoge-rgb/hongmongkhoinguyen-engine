export enum LogLevel {
  Debug = 0,
  Info = 1,
  Warning = 2,
  Error = 3
}

export class LogEntry {
  level: LogLevel;
  message: string;
  timestamp: number;
  context: unknown;

  constructor(level: LogLevel, message: string, context?: unknown) {
    this.level = level;
    this.message = message;
    this.timestamp = Date.now();
    this.context = context;
  }
}

export class ReplicationLogger {
  private logs: LogEntry[] = [];
  private minLevel = LogLevel.Info;

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  getMinLevel(): LogLevel {
    return this.minLevel;
  }

  log(level: LogLevel, message: string, context?: unknown): void {
    if (level < this.minLevel) {
      return;
    }
    this.logs.push(new LogEntry(level, message, context));
  }

  debug(message: string, context?: unknown): void {
    this.log(LogLevel.Debug, message, context);
  }

  info(message: string, context?: unknown): void {
    this.log(LogLevel.Info, message, context);
  }

  warning(message: string, context?: unknown): void {
    this.log(LogLevel.Warning, message, context);
  }

  error(message: string, context?: unknown): void {
    this.log(LogLevel.Error, message, context);
  }

  getLogs(): LogEntry[] {
    return this.logs;
  }

  clear(): void {
    this.logs = [];
  }
}
