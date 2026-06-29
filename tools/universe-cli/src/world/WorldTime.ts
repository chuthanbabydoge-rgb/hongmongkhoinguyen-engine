export type TimeOfDay = "sunrise" | "morning" | "noon" | "evening" | "night";

export class WorldTime {
  private hours = 0;
  private minutes = 0;
  private seconds = 0;
  private speed = 1.0;

  setTime(hours: number, minutes: number, seconds: number): void {
    this.hours = hours;
    this.minutes = minutes;
    this.seconds = seconds;
  }

  getTime(): { hours: number; minutes: number; seconds: number } {
    return { hours: this.hours, minutes: this.minutes, seconds: this.seconds };
  }

  setSpeed(speed: number): void {
    this.speed = speed;
  }

  getSpeed(): number {
    return this.speed;
  }

  getTimeOfDay(): TimeOfDay {
    if (this.hours >= 5 && this.hours < 8) return "sunrise";
    if (this.hours >= 8 && this.hours < 12) return "morning";
    if (this.hours >= 12 && this.hours < 17) return "noon";
    if (this.hours >= 17 && this.hours < 20) return "evening";
    return "night";
  }

  update(deltaTime: number): void {
    this.seconds += deltaTime * this.speed;
    if (this.seconds >= 60) {
      this.seconds = 0;
      this.minutes++;
      if (this.minutes >= 60) {
        this.minutes = 0;
        this.hours++;
        if (this.hours >= 24) {
          this.hours = 0;
        }
      }
    }
  }
}
