export class TimeManager {
  private startTime = 0;
  private currentTime = 0;
  private lastTime = 0;
  private deltaTime = 0;
  private elapsedTime = 0;
  private fixedDeltaTime = 0.01667;
  private timeScale = 1;
  private paused = false;

  start(): void {
    this.startTime = Date.now();
    this.lastTime = this.startTime;
  }

  stop(): void {
    this.startTime = 0;
    this.currentTime = 0;
    this.lastTime = 0;
  }

  update(): void {
    if (this.paused) {
      this.deltaTime = 0;
      return;
    }

    this.currentTime = Date.now();
    const rawDeltaTime = (this.currentTime - this.lastTime) / 1000;
    this.deltaTime = rawDeltaTime * this.timeScale;
    this.elapsedTime += this.deltaTime;
    this.lastTime = this.currentTime;
  }

  getDeltaTime(): number {
    return this.deltaTime;
  }

  getFixedDeltaTime(): number {
    return this.fixedDeltaTime;
  }

  setFixedDeltaTime(deltaTime: number): void {
    this.fixedDeltaTime = deltaTime;
  }

  getElapsedTime(): number {
    return this.elapsedTime;
  }

  getTimeScale(): number {
    return this.timeScale;
  }

  setTimeScale(scale: number): void {
    this.timeScale = scale;
  }

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    this.paused = false;
    this.lastTime = Date.now();
  }

  isPaused(): boolean {
    return this.paused;
  }

  reset(): void {
    this.startTime = 0;
    this.currentTime = 0;
    this.lastTime = 0;
    this.deltaTime = 0;
    this.elapsedTime = 0;
  }
}
