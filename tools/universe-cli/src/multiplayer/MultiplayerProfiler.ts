export class ProfileData {
  operation: string;
  duration: number;
  timestamp: number;

  constructor(operation: string, duration: number) {
    this.operation = operation;
    this.duration = duration;
    this.timestamp = Date.now();
  }

  clone(): ProfileData {
    return new ProfileData(this.operation, this.duration);
  }
}

export class MultiplayerProfiler {
  private profiles: ProfileData[] = [];
  private enabled = true;

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  startProfile(operation: string): number {
    if (!this.enabled) {
      return 0;
    }
    return performance.now();
  }

  endProfile(operation: string, startTime: number): void {
    if (!this.enabled || startTime === 0) {
      return;
    }
    const duration = performance.now() - startTime;
    this.profiles.push(new ProfileData(operation, duration));
  }

  getProfiles(): ProfileData[] {
    return this.profiles;
  }

  getProfilesByOperation(operation: string): ProfileData[] {
    return this.profiles.filter((p) => p.operation === operation);
  }

  clear(): void {
    this.profiles = [];
  }

  getAverageDuration(operation: string): number {
    const profiles = this.getProfilesByOperation(operation);
    if (profiles.length === 0) {
      return 0;
    }
    const total = profiles.reduce((sum, p) => sum + p.duration, 0);
    return total / profiles.length;
  }
}
