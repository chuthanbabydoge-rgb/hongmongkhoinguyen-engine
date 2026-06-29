export class Input {
  tick: number;
  data: any;
  timestamp: number;

  constructor(tick: number, data: any) {
    this.tick = tick;
    this.data = data;
    this.timestamp = Date.now();
  }
}

export class InputBuffer {
  private buffer: Map<number, Input> = new Map();
  private maxTicks: number;

  constructor(maxTicks: number = 100) {
    this.maxTicks = maxTicks;
  }

  addInput(input: Input): void {
    this.buffer.set(input.tick, input);
    this.trimBuffer();
  }

  getInput(tick: number): Input | undefined {
    return this.buffer.get(tick);
  }

  getInputsSince(tick: number): Input[] {
    const inputs: Input[] = [];
    this.buffer.forEach((input, inputTick) => {
      if (inputTick >= tick) {
        inputs.push(input);
      }
    });
    return inputs.sort((a, b) => a.tick - b.tick);
  }

  removeInput(tick: number): boolean {
    return this.buffer.delete(tick);
  }

  clear(): void {
    this.buffer.clear();
  }

  getInputCount(): number {
    return this.buffer.size;
  }

  private trimBuffer(): void {
    if (this.buffer.size <= this.maxTicks) {
      return;
    }
    const ticks = Array.from(this.buffer.keys()).sort((a, b) => a - b);
    const toRemove = ticks.slice(0, ticks.length - this.maxTicks);
    toRemove.forEach((tick) => this.buffer.delete(tick));
  }

  setMaxTicks(max: number): void {
    this.maxTicks = max;
  }

  getMaxTicks(): number {
    return this.maxTicks;
  }
}
