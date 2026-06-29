export class ReplayFrame {
  tick: number;
  state: any;
  inputs: any[];
  timestamp: number;

  constructor(tick: number, state: any, inputs: any[]) {
    this.tick = tick;
    this.state = state;
    this.inputs = inputs;
    this.timestamp = Date.now();
  }
}

export class ReplayBuffer {
  private frames: ReplayFrame[] = [];
  private maxFrames: number;

  constructor(maxFrames: number = 1000) {
    this.maxFrames = maxFrames;
  }

  addFrame(frame: ReplayFrame): void {
    if (this.frames.length >= this.maxFrames) {
      this.frames.shift();
    }
    this.frames.push(frame);
  }

  getFrame(tick: number): ReplayFrame | undefined {
    return this.frames.find((frame) => frame.tick === tick);
  }

  getFramesBetween(startTick: number, endTick: number): ReplayFrame[] {
    return this.frames.filter((frame) => 
      frame.tick >= startTick && frame.tick <= endTick
    );
  }

  getLatestFrame(): ReplayFrame | undefined {
    return this.frames[this.frames.length - 1];
  }

  clear(): void {
    this.frames = [];
  }

  getFrameCount(): number {
    return this.frames.length;
  }

  setMaxFrames(max: number): void {
    this.maxFrames = max;
  }

  getMaxFrames(): number {
    return this.maxFrames;
  }
}
