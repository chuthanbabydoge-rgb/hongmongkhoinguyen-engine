export class AudioStatistics {
  private sourceCount: number;
  private listenerCount: number;
  private playCount: number;
  private pauseCount: number;
  private stopCount: number;
  private totalPlayTime: number;
  private peakSourceCount: number;
  private currentMemoryUsage: number;
  private peakMemoryUsage: number;

  constructor() {
    this.sourceCount = 0;
    this.listenerCount = 0;
    this.playCount = 0;
    this.pauseCount = 0;
    this.stopCount = 0;
    this.totalPlayTime = 0;
    this.peakSourceCount = 0;
    this.currentMemoryUsage = 0;
    this.peakMemoryUsage = 0;
  }

  incrementSourceCount(): void {
    this.sourceCount++;
    if (this.sourceCount > this.peakSourceCount) {
      this.peakSourceCount = this.sourceCount;
    }
  }

  decrementSourceCount(): void {
    this.sourceCount = Math.max(0, this.sourceCount - 1);
  }

  incrementListenerCount(): void {
    this.listenerCount++;
  }

  decrementListenerCount(): void {
    this.listenerCount = Math.max(0, this.listenerCount - 1);
  }

  incrementPlayCount(): void {
    this.playCount++;
  }

  incrementPauseCount(): void {
    this.pauseCount++;
  }

  incrementStopCount(): void {
    this.stopCount++;
  }

  addPlayTime(time: number): void {
    this.totalPlayTime += time;
  }

  setMemoryUsage(bytes: number): void {
    this.currentMemoryUsage = bytes;
    if (bytes > this.peakMemoryUsage) {
      this.peakMemoryUsage = bytes;
    }
  }

  update(deltaTime: number): void {
    // Update statistics over time
  }

  getSourceCount(): number {
    return this.sourceCount;
  }

  getListenerCount(): number {
    return this.listenerCount;
  }

  getPlayCount(): number {
    return this.playCount;
  }

  getPauseCount(): number {
    return this.pauseCount;
  }

  getStopCount(): number {
    return this.stopCount;
  }

  getTotalPlayTime(): number {
    return this.totalPlayTime;
  }

  getPeakSourceCount(): number {
    return this.peakSourceCount;
  }

  getCurrentMemoryUsage(): number {
    return this.currentMemoryUsage;
  }

  getPeakMemoryUsage(): number {
    return this.peakMemoryUsage;
  }

  reset(): void {
    this.sourceCount = 0;
    this.listenerCount = 0;
    this.playCount = 0;
    this.pauseCount = 0;
    this.stopCount = 0;
    this.totalPlayTime = 0;
    this.peakSourceCount = 0;
    this.currentMemoryUsage = 0;
    this.peakMemoryUsage = 0;
  }

  clone(): AudioStatistics {
    const clone = new AudioStatistics();
    clone.sourceCount = this.sourceCount;
    clone.listenerCount = this.listenerCount;
    clone.playCount = this.playCount;
    clone.pauseCount = this.pauseCount;
    clone.stopCount = this.stopCount;
    clone.totalPlayTime = this.totalPlayTime;
    clone.peakSourceCount = this.peakSourceCount;
    clone.currentMemoryUsage = this.currentMemoryUsage;
    clone.peakMemoryUsage = this.peakMemoryUsage;
    return clone;
  }
}
