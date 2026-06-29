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

  constructor(level: LogLevel, message: string) {
    this.level = level;
    this.message = message;
    this.timestamp = Date.now();
  }

  clone(): LogEntry {
    return new LogEntry(this.level, this.message);
  }
}

export class MultiplayerLogger {
  private logs: LogEntry[] = [];
  private minLevel = LogLevel.Info;

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }

  getMinLevel(): LogLevel {
    return this.minLevel;
  }

  log(level: LogLevel, message: string): void {
    if (level < this.minLevel) {
      return;
    }
    this.logs.push(new LogEntry(level, message));
  }

  debug(message: string): void {
    this.log(LogLevel.Debug, message);
  }

  info(message: string): void {
    this.log(LogLevel.Info, message);
  }

  warning(message: string): void {
    this.log(LogLevel.Warning, message);
  }

  error(message: string): void {
    this.log(LogLevel.Error, message);
  }

  getLogs(): LogEntry[] {
    return this.logs;
  }

  getLogsByLevel(level: LogLevel): LogEntry[] {
    return this.logs.filter((log) => log.level === level);
  }

  clear(): void {
    this.logs = [];
  }
}
