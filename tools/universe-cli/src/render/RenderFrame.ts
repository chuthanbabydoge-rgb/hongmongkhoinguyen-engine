export interface RenderFrame {
  id: number;
  index: number;
  timestamp: number;
  deltaTime: number;
  totalTime: number;
}

export class RenderFrameManager {
  private currentFrame: RenderFrame;
  private frameCount = 0;

  constructor() {
    this.currentFrame = {
      id: 0,
      index: 0,
      timestamp: 0,
      deltaTime: 0,
      totalTime: 0
    };
  }

  beginFrame(): void {
    this.frameCount++;
    this.currentFrame = {
      id: this.frameCount,
      index: this.frameCount,
      timestamp: Date.now(),
      deltaTime: 0,
      totalTime: 0
    };
  }

  endFrame(): void {
    const now = Date.now();
    this.currentFrame.deltaTime = now - this.currentFrame.timestamp;
    this.currentFrame.totalTime += this.currentFrame.deltaTime;
  }

  getCurrentFrame(): RenderFrame {
    return this.currentFrame;
  }

  getFrameCount(): number {
    return this.frameCount;
  }
}
