export class AIProfiler {
  enabled: boolean;
  profiles: Map<string, ProfileData>;

  constructor() {
    this.enabled = false;
    this.profiles = new Map();
  }

  startProfile(name: string): void {
    if (!this.enabled) {
      return;
    }

    const profile = this.profiles.get(name) || new ProfileData(name);
    profile.startTime = Date.now();
    this.profiles.set(name, profile);
  }

  endProfile(name: string): void {
    if (!this.enabled) {
      return;
    }

    const profile = this.profiles.get(name);
    if (!profile) {
      return;
    }

    const elapsed = Date.now() - profile.startTime;
    profile.totalTime += elapsed;
    profile.callCount++;
    profile.averageTime = profile.totalTime / profile.callCount;
    profile.maxTime = Math.max(profile.maxTime, elapsed);
    profile.minTime = Math.min(profile.minTime, elapsed);
  }

  getProfile(name: string): ProfileData | null {
    return this.profiles.get(name) || null;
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

  clone(): AIProfiler {
    const clone = new AIProfiler();
    clone.enabled = this.enabled;
    clone.profiles = new Map();
    this.profiles.forEach((value, key) => {
      clone.profiles.set(key, value.clone());
    });
    return clone;
  }
}

export class ProfileData {
  name: string;
  startTime: number;
  totalTime: number;
  callCount: number;
  averageTime: number;
  maxTime: number;
  minTime: number;

  constructor(name: string) {
    this.name = name;
    this.startTime = 0;
    this.totalTime = 0;
    this.callCount = 0;
    this.averageTime = 0;
    this.maxTime = 0;
    this.minTime = Infinity;
  }

  clone(): ProfileData {
    const clone = new ProfileData(this.name);
    clone.startTime = this.startTime;
    clone.totalTime = this.totalTime;
    clone.callCount = this.callCount;
    clone.averageTime = this.averageTime;
    clone.maxTime = this.maxTime;
    clone.minTime = this.minTime;
    return clone;
  }
}
