export class Clock {
  private startTime = 0;
  private elapsed = 0;

  start(): void {
    this.startTime = Date.now();
  }

  stop(): void {
    this.elapsed = Date.now() - this.startTime;
  }

  getElapsed(): number {
    return this.elapsed;
  }

  getElapsedSeconds(): number {
    return this.elapsed / 1000;
  }

  reset(): void {
    this.startTime = 0;
    this.elapsed = 0;
  }
}
