import { NetworkLogger } from "./NetworkLogger.js";

export class BandwidthManager {
  private uploadLimit = 0;
  private downloadLimit = 0;
  private currentUpload = 0;
  private currentDownload = 0;
  private logger: NetworkLogger;

  constructor() {
    this.logger = new NetworkLogger();
  }

  setUploadLimit(limit: number): void {
    this.uploadLimit = limit;
    this.logger.info(`Upload limit set to ${limit} bytes/sec`);
  }

  setDownloadLimit(limit: number): void {
    this.downloadLimit = limit;
    this.logger.info(`Download limit set to ${limit} bytes/sec`);
  }

  getUploadLimit(): number {
    return this.uploadLimit;
  }

  getDownloadLimit(): number {
    return this.downloadLimit;
  }

  getCurrentUpload(): number {
    return this.currentUpload;
  }

  getCurrentDownload(): number {
    return this.currentDownload;
  }

  trackUpload(bytes: number): void {
    this.currentUpload += bytes;
  }

  trackDownload(bytes: number): void {
    this.currentDownload += bytes;
  }

  reset(): void {
    this.currentUpload = 0;
    this.currentDownload = 0;
  }

  tick(deltaTime: number): void {
    // Decay bandwidth usage
    this.currentUpload *= 0.95;
    this.currentDownload *= 0.95;
  }
}
