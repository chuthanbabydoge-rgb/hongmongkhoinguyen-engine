export class LatencyMonitor {
  private latencies: number[] = [];
  private maxSamples: number;
  private enabled: boolean;

  constructor(maxSamples: number = 100) {
    this.maxSamples = maxSamples;
    this.enabled = true;
  }

  record(latency: number): void {
    if (!this.enabled) {
      return;
    }
    this.latencies.push(latency);
    if (this.latencies.length > this.maxSamples) {
      this.latencies.shift();
    }
  }

  getAverage(): number {
    if (this.latencies.length === 0) {
      return 0;
    }
    const sum = this.latencies.reduce((a, b) => a + b, 0);
    return sum / this.latencies.length;
  }

  getMin(): number {
    if (this.latencies.length === 0) {
      return 0;
    }
    return Math.min(...this.latencies);
  }

  getMax(): number {
    if (this.latencies.length === 0) {
      return 0;
    }
    return Math.max(...this.latencies);
  }

  getMedian(): number {
    if (this.latencies.length === 0) {
      return 0;
    }
    const sorted = [...this.latencies].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  }

  getPercentile(percentile: number): number {
    if (this.latencies.length === 0) {
      return 0;
    }
    const sorted = [...this.latencies].sort((a, b) => a - b);
    const index = Math.floor((percentile / 100) * sorted.length);
    return sorted[Math.min(index, sorted.length - 1)];
  }

  getCount(): number {
    return this.latencies.length;
  }

  clear(): void {
    this.latencies = [];
  }

  setMaxSamples(max: number): void {
    this.maxSamples = max;
  }

  getMaxSamples(): number {
    return this.maxSamples;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): LatencyMonitor {
    const monitor = new LatencyMonitor(this.maxSamples);
    monitor.latencies = [...this.latencies];
    monitor.enabled = this.enabled;
    return monitor;
  }
}
