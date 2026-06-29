export class FixedTime {
  private fixedDeltaTime = 0.01667;
  private accumulator = 0;

  constructor(fixedDeltaTime: number = 0.01667) {
    this.fixedDeltaTime = fixedDeltaTime;
  }

  update(deltaTime: number): number {
    this.accumulator += deltaTime;
    const steps = Math.floor(this.accumulator / this.fixedDeltaTime);
    this.accumulator -= steps * this.fixedDeltaTime;
    return steps;
  }

  getFixedDeltaTime(): number {
    return this.fixedDeltaTime;
  }

  setFixedDeltaTime(deltaTime: number): void {
    this.fixedDeltaTime = deltaTime;
  }

  getAccumulator(): number {
    return this.accumulator;
  }

  reset(): void {
    this.accumulator = 0;
  }
}
