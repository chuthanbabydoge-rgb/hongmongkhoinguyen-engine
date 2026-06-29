export class Timer {
  private duration = 0;
  private elapsed = 0;
  private running = false;

  constructor(duration: number) {
    this.duration = duration;
  }

  start(): void {
    this.running = true;
    this.elapsed = 0;
  }

  stop(): void {
    this.running = false;
  }

  reset(): void {
    this.elapsed = 0;
    this.running = false;
  }

  update(deltaTime: number): void {
    if (this.running) {
      this.elapsed += deltaTime;
    }
  }

  isComplete(): boolean {
    return this.elapsed >= this.duration;
  }

  getProgress(): number {
    return Math.min(this.elapsed / this.duration, 1);
  }

  getRemaining(): number {
    return Math.max(this.duration - this.elapsed, 0);
  }

  setDuration(duration: number): void {
    this.duration = duration;
  }

  getDuration(): number {
    return this.duration;
  }
}
