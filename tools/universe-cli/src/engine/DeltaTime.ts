export class DeltaTime {
  private value = 0;
  private smoothed = 0;
  private smoothingFactor = 0.1;

  update(deltaTime: number): void {
    this.value = deltaTime;
    this.smoothed = this.smoothed + (deltaTime - this.smoothed) * this.smoothingFactor;
  }

  getValue(): number {
    return this.value;
  }

  getSmoothed(): number {
    return this.smoothed;
  }

  setSmoothingFactor(factor: number): void {
    this.smoothingFactor = Math.max(0, Math.min(1, factor));
  }

  reset(): void {
    this.value = 0;
    this.smoothed = 0;
  }
}
