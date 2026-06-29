export class ProfileData {
  name: string;
  callCount: number;
  totalTime: number;
  minTime: number;
  maxTime: number;

  constructor(name: string) {
    this.name = name;
    this.callCount = 0;
    this.totalTime = 0;
    this.minTime = Infinity;
    this.maxTime = 0;
  }

  record(time: number): void {
    this.callCount++;
    this.totalTime += time;
    this.minTime = Math.min(this.minTime, time);
    this.maxTime = Math.max(this.maxTime, time);
  }

  getAverageTime(): number {
    if (this.callCount === 0) {
      return 0;
    }
    return this.totalTime / this.callCount;
  }

  reset(): void {
    this.callCount = 0;
    this.totalTime = 0;
    this.minTime = Infinity;
    this.maxTime = 0;
  }
}

export class NetworkProfiler {
  private profiles: Map<string, ProfileData> = new Map();
  private enabled: boolean;

  constructor() {
    this.enabled = false;
  }

  start(name: string): number {
    if (!this.enabled) {
      return 0;
    }
    return performance.now();
  }

  end(name: string, startTime: number): void {
    if (!this.enabled) {
      return;
    }
    const elapsed = performance.now() - startTime;
    let profile = this.profiles.get(name);
    if (!profile) {
      profile = new ProfileData(name);
      this.profiles.set(name, profile);
    }
    profile.record(elapsed);
  }

  getProfile(name: string): ProfileData | undefined {
    return this.profiles.get(name);
  }

  getAllProfiles(): ProfileData[] {
    return Array.from(this.profiles.values());
  }

  reset(): void {
    this.profiles.clear();
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): NetworkProfiler {
    const profiler = new NetworkProfiler();
    profiler.enabled = this.enabled;
    profiler.profiles = new Map(
      Array.from(this.profiles.entries()).map(([name, data]) => {
        const clone = new ProfileData(name);
        clone.callCount = data.callCount;
        clone.totalTime = data.totalTime;
        clone.minTime = data.minTime;
        clone.maxTime = data.maxTime;
        return [name, clone];
      })
    );
    return profiler;
  }
}
