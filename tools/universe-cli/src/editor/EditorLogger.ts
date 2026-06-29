export enum LogLevel {
  Debug,
  Info,
  Warning,
  Error
}

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: number;
}

export class EditorLogger {
  private logs: LogEntry[];
  private minLevel: LogLevel;

  constructor() {
    this.logs = [];
    this.minLevel = LogLevel.Info;
  }

  log(level: LogLevel, message: string): void {
    if (level < this.minLevel) {
      return;
    }
    const entry: LogEntry = {
      level,
      message,
      timestamp: Date.now()
    };
    this.logs.push(entry);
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
    return this.logs.filter(log => log.level === level);
  }

  clear(): void {
    this.logs = [];
  }

  getMinLevel(): LogLevel {
    return this.minLevel;
  }

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }
}
