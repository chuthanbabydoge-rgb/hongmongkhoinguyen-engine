export class AudioProfiler {
  private enabled: boolean;
  private frameTime: number;
  private peakFrameTime: number;
  private totalFrames: number;
  private totalTime: number;

  constructor() {
    this.enabled = true;
    this.frameTime = 0;
    this.peakFrameTime = 0;
    this.totalFrames = 0;
    this.totalTime = 0;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  startFrame(): void {
    if (!this.enabled) {
      return;
    }
    this.frameTime = performance.now();
  }

  endFrame(): void {
    if (!this.enabled) {
      return;
    }
    const elapsed = performance.now() - this.frameTime;
    this.totalFrames++;
    this.totalTime += elapsed;
    if (elapsed > this.peakFrameTime) {
      this.peakFrameTime = elapsed;
    }
  }

  getAverageFrameTime(): number {
    if (this.totalFrames === 0) {
      return 0;
    }
    return this.totalTime / this.totalFrames;
  }

  getPeakFrameTime(): number {
    return this.peakFrameTime;
  }

  getTotalFrames(): number {
    return this.totalFrames;
  }

  getTotalTime(): number {
    return this.totalTime;
  }

  getFPS(): number {
    const avgTime = this.getAverageFrameTime();
    if (avgTime === 0) {
      return 0;
    }
    return 1000 / avgTime;
  }

  reset(): void {
    this.frameTime = 0;
    this.peakFrameTime = 0;
    this.totalFrames = 0;
    this.totalTime = 0;
  }

  clone(): AudioProfiler {
    const clone = new AudioProfiler();
    clone.enabled = this.enabled;
    return clone;
  }
}
