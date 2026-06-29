export class FPSCounter {
  private frameCount = 0;
  private lastTime = 0;
  private fps = 0;
  private updateInterval = 0.5;
  private timeSinceUpdate = 0;

  constructor() {
    this.lastTime = Date.now();
  }

  update(deltaTime: number): void {
    this.frameCount++;
    this.timeSinceUpdate += deltaTime;

    if (this.timeSinceUpdate >= this.updateInterval) {
      this.fps = this.frameCount / this.timeSinceUpdate;
      this.frameCount = 0;
      this.timeSinceUpdate = 0;
    }
  }

  getFPS(): number {
    return this.fps;
  }

  getFrameTime(): number {
    return this.fps > 0 ? 1 / this.fps : 0;
  }

  setUpdateInterval(interval: number): void {
    this.updateInterval = interval;
  }

  reset(): void {
    this.frameCount = 0;
    this.lastTime = Date.now();
    this.fps = 0;
    this.timeSinceUpdate = 0;
  }
}
