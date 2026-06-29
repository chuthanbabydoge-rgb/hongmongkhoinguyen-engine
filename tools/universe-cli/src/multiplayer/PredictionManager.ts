export class PredictionManager {
  private enabled: boolean;
  private predictionBuffer: any[] = [];
  private maxBufferSize: number;

  constructor(enabled: boolean = true, maxBufferSize: number = 1000) {
    this.enabled = enabled;
    this.maxBufferSize = maxBufferSize;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  predict(input: any): void {
    if (!this.enabled) {
      return;
    }
    if (this.predictionBuffer.length >= this.maxBufferSize) {
      this.predictionBuffer.shift();
    }
    this.predictionBuffer.push({
      input,
      timestamp: Date.now()
    });
  }

  getPrediction(index: number): any | undefined {
    return this.predictionBuffer[index];
  }

  getPredictionCount(): number {
    return this.predictionBuffer.length;
  }

  clear(): void {
    this.predictionBuffer = [];
  }

  setMaxBufferSize(size: number): void {
    this.maxBufferSize = size;
  }

  getMaxBufferSize(): number {
    return this.maxBufferSize;
  }
}
