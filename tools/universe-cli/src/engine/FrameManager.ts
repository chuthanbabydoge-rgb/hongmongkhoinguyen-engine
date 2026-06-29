export class FrameManager {
  private frameCount = 0;
  private maxFrames = -1;

  constructor(maxFrames: number = -1) {
    this.maxFrames = maxFrames;
  }

  increment(): void {
    this.frameCount++;
  }

  getFrameCount(): number {
    return this.frameCount;
  }

  setMaxFrames(max: number): void {
    this.maxFrames = max;
  }

  getMaxFrames(): number {
    return this.maxFrames;
  }

  shouldStop(): boolean {
    return this.maxFrames > 0 && this.frameCount >= this.maxFrames;
  }

  reset(): void {
    this.frameCount = 0;
  }
}
