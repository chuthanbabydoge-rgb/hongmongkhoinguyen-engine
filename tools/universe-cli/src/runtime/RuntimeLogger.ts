export class RuntimeLogger {
  private static readonly levels = ["START", "SUCCESS", "WARNING", "FAILED", "TIME"] as const;

  log(level: (typeof RuntimeLogger.levels)[number], message: string): void {
    console.log(`[runtime][${level}] ${message}`);
  }

  start(message: string): void {
    this.log("START", message);
  }

  success(message: string): void {
    this.log("SUCCESS", message);
  }

  warning(message: string): void {
    this.log("WARNING", message);
  }

  failed(message: string): void {
    this.log("FAILED", message);
  }

  time(message: string): void {
    this.log("TIME", message);
  }
}
