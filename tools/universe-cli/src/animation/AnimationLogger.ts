export enum AnimationLogLevel {
  Debug = "debug",
  Info = "info",
  Warn = "warn",
  Error = "error"
}

export class AnimationLogger {
  private logLevel: AnimationLogLevel;

  constructor(logLevel: AnimationLogLevel = AnimationLogLevel.Info) {
    this.logLevel = logLevel;
  }

  setLogLevel(level: AnimationLogLevel): void {
    this.logLevel = level;
  }

  getLogLevel(): AnimationLogLevel {
    return this.logLevel;
  }

  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AnimationLogLevel.Debug)) {
      console.debug(`[Animation Debug] ${message}`, ...args);
    }
  }

  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AnimationLogLevel.Info)) {
      console.info(`[Animation Info] ${message}`, ...args);
    }
  }

  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AnimationLogLevel.Warn)) {
      console.warn(`[Animation Warn] ${message}`, ...args);
    }
  }

  error(message: string, ...args: unknown[]): void {
    if (this.shouldLog(AnimationLogLevel.Error)) {
      console.error(`[Animation Error] ${message}`, ...args);
    }
  }

  private shouldLog(level: AnimationLogLevel): boolean {
    const levels = [AnimationLogLevel.Debug, AnimationLogLevel.Info, AnimationLogLevel.Warn, AnimationLogLevel.Error];
    return levels.indexOf(level) >= levels.indexOf(this.logLevel);
  }
}
