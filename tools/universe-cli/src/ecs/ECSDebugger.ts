export class ECSDebugger {
  private enabled = false;
  private logs: string[] = [];

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  log(message: string): void {
    if (this.enabled) {
      this.logs.push(`[${new Date().toISOString()}] ${message}`);
      console.log(`[ECS Debugger] ${message}`);
    }
  }

  getLogs(): string[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }
}
