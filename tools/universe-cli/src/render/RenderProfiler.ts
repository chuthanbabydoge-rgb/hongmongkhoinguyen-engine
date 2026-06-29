export interface ProfileEntry {
  name: string;
  startTime: number;
  endTime: number;
  duration: number;
  depth: number;
}

export class RenderProfiler {
  private entries: ProfileEntry[] = [];
  private stack: ProfileEntry[] = [];
  private enabled = true;

  enable(): void {
    this.enabled = true;
  }

  disable(): void {
    this.enabled = false;
  }

  begin(name: string): void {
    if (!this.enabled) return;
    const entry: ProfileEntry = {
      name,
      startTime: performance.now(),
      endTime: 0,
      duration: 0,
      depth: this.stack.length
    };
    this.stack.push(entry);
  }

  end(): void {
    if (!this.enabled || this.stack.length === 0) return;
    const entry = this.stack.pop();
    if (entry) {
      entry.endTime = performance.now();
      entry.duration = entry.endTime - entry.startTime;
      this.entries.push(entry);
    }
  }

  push(name: string): void {
    this.begin(name);
  }

  pop(): void {
    this.end();
  }

  report(): ProfileEntry[] {
    return [...this.entries];
  }

  clear(): void {
    this.entries = [];
    this.stack = [];
  }

  getReport(): string {
    let report = "Profiler Report:\n";
    for (const entry of this.entries) {
      const indent = "  ".repeat(entry.depth);
      report += `${indent}${entry.name}: ${entry.duration.toFixed(2)}ms\n`;
    }
    return report;
  }
}
