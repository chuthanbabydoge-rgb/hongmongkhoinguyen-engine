export class ProfileData {
  name: string;
  duration: number;
  timestamp: number;

  constructor(name: string, duration: number) {
    this.name = name;
    this.duration = duration;
    this.timestamp = Date.now();
  }
}

export class ReplicationProfiler {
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
    const duration = performance.now() - startTime;
    this.profiles.push(new ProfileData(name, duration));
  }

  getProfiles(): ProfileData[] {
    return this.profiles;
  }

  getAverageDuration(name: string): number {
    const filtered = this.profiles.filter((p) => p.name === name);
    if (filtered.length === 0) {
      return 0;
    }
    const sum = filtered.reduce((acc, p) => acc + p.duration, 0);
    return sum / filtered.length;
  }

  clear(): void {
    this.profiles = [];
  }
}
