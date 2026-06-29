export enum AudioLogLevel {
  Debug = "debug",
  Info = "info",
  Warn = "warn",
  Error = "error"
}

export class AudioLogger {
  private logLevel: AudioLogLevel;

  constructor(logLevel: AudioLogLevel = AudioLogLevel.Info) {
    this.logLevel = logLevel;
  }

  setLogLevel(level: AudioLogLevel): void {
    this.logLevel = level;
  }

  getLogLevel(): AudioLogLevel {
    return this.logLevel;
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AudioLogLevel.Debug)) {
      console.debug(`[Audio Debug] ${message}`, ...args);
    }
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AudioLogLevel.Info)) {
      console.info(`[Audio Info] ${message}`, ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AudioLogLevel.Warn)) {
      console.warn(`[Audio Warn] ${message}`, ...args);
    }
  }

  error(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AudioLogLevel.Error)) {
      console.error(`[Audio Error] ${message}`, ...args);
    }
  }

  private shouldLog(level: AudioLogLevel): boolean {
    const levels = [AudioLogLevel.Debug, AudioLogLevel.Info, AudioLogLevel.Warn, AudioLogLevel.Error];
    return levels.indexOf(level) >= levels.indexOf(this.logLevel);
  }
}
