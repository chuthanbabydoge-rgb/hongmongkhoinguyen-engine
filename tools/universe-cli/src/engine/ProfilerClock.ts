export class ProfilerClock {
  private startTime = 0;
  private endTime = 0;
  private samples: number[] = [];
  private maxSamples = 100;

  start(): void {
    this.startTime = performance.now();
  }

  stop(): void {
    this.endTime = performance.now();
    const duration = this.endTime - this.startTime;
    this.samples.push(duration);
    if (this.samples.length > this.maxSamples) {
      this.samples.shift();
    }
  }

  getDuration(): number {
    return this.endTime - this.startTime;
  }

  getAverageDuration(): number {
    if (this.samples.length === 0) return 0;
    const sum = this.samples.reduce((a, b) => a + b, 0);
    return sum / this.samples.length;
  }

  getMaxDuration(): number {
    if (this.samples.length === 0) return 0;
    return Math.max(...this.samples);
  }

  getMinDuration(): number {
    if (this.samples.length === 0) return 0;
    return Math.min(...this.samples);
  }

  getSampleCount(): number {
    return this.samples.length;
  }

  setMaxSamples(max: number): void {
    this.maxSamples = max;
    while (this.samples.length > max) {
      this.samples.shift();
    }
  }

  reset(): void {
    this.samples = [];
    this.startTime = 0;
    this.endTime = 0;
  }
}
