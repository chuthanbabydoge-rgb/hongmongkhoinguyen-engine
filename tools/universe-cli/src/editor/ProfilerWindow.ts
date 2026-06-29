import { EditorWindow } from "./EditorWindow.js";

export interface ProfilerData {
  cpu: number;
  gpu: number;
  memory: number;
  physics: number;
  animation: number;
  audio: number;
  networking: number;
  rendering: number;
  timestamp: number;
}

export class ProfilerWindow extends EditorWindow {
  private data: ProfilerData[];
  private maxDataPoints: number;
  private enabled: boolean;

  constructor() {
    super("profiler", "Profiler");
    this.data = [];
    this.maxDataPoints = 100;
    this.enabled = true;
  }

  addData(data: ProfilerData): void {
    this.data.push(data);
    if (this.data.length > this.maxDataPoints) {
      this.data.shift();
    }
  }

  getData(): ProfilerData[] {
    return this.data;
  }

  getLatestData(): ProfilerData | null {
    if (this.data.length === 0) {
      return null;
    }
    return this.data[this.data.length - 1];
  }

  getMaxDataPoints(): number {
    return this.maxDataPoints;
  }

  setMaxDataPoints(max: number): void {
    this.maxDataPoints = max;
    while (this.data.length > this.maxDataPoints) {
      this.data.shift();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  toggle(): void {
    this.enabled = !this.enabled;
  }

  getAverageCPU(): number {
    if (this.data.length === 0) return 0;
    return this.data.reduce((sum, d) => sum + d.cpu, 0) / this.data.length;
  }

  getAverageGPU(): number {
    if (this.data.length === 0) return 0;
    return this.data.reduce((sum, d) => sum + d.gpu, 0) / this.data.length;
  }

  getAverageMemory(): number {
    if (this.data.length === 0) return 0;
    return this.data.reduce((sum, d) => sum + d.memory, 0) / this.data.length;
  }

  clear(): void {
    this.data = [];
  }

  render(): void {
  }

  clone(): ProfilerWindow {
    const cloned = new ProfilerWindow();
    cloned.data = this.data.map(d => ({ ...d }));
    cloned.setMaxDataPoints(this.maxDataPoints);
    cloned.setEnabled(this.enabled);
    return cloned;
  }
}
