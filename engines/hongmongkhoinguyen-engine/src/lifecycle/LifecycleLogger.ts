export class LifecycleLogger {
  log(level: "START" | "SUCCESS" | "FAILED" | "TIME", message: string): void {
    console.log(`[lifecycle][${level}] ${message}`);
  }

  start(message: string): void {
    this.log("START", message);
  }

  success(message: string): void {
    this.log("SUCCESS", message);
  }

  failed(message: string): void {
    this.log("FAILED", message);
  }

  time(message: string): void {
    this.log("TIME", message);
  }
}
