export class HeartbeatManager {
  private lastHeartbeat: number;
  private heartbeatInterval: number;
  private timeoutThreshold: number;
  private enabled: boolean;

  constructor(heartbeatInterval: number = 1000, timeoutThreshold: number = 5000) {
    this.lastHeartbeat = Date.now();
    this.heartbeatInterval = heartbeatInterval;
    this.timeoutThreshold = timeoutThreshold;
    this.enabled = true;
  }

  sendHeartbeat(): void {
    if (!this.enabled) {
      return;
    }
    this.lastHeartbeat = Date.now();
  }

  receiveHeartbeat(): void {
    if (!this.enabled) {
      return;
    }
    this.lastHeartbeat = Date.now();
  }

  shouldSend(): boolean {
    if (!this.enabled) {
      return false;
    }
    return Date.now() - this.lastHeartbeat >= this.heartbeatInterval;
  }

  isTimeout(): boolean {
    if (!this.enabled) {
      return false;
    }
    return Date.now() - this.lastHeartbeat >= this.timeoutThreshold;
  }

  getLastHeartbeat(): number {
    return this.lastHeartbeat;
  }

  getTimeSinceLastHeartbeat(): number {
    return Date.now() - this.lastHeartbeat;
  }

  setHeartbeatInterval(interval: number): void {
    this.heartbeatInterval = interval;
  }

  getHeartbeatInterval(): number {
    return this.heartbeatInterval;
  }

  setTimeoutThreshold(threshold: number): void {
    this.timeoutThreshold = threshold;
  }

  getTimeoutThreshold(): number {
    return this.timeoutThreshold;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): HeartbeatManager {
    const manager = new HeartbeatManager(this.heartbeatInterval, this.timeoutThreshold);
    manager.lastHeartbeat = this.lastHeartbeat;
    manager.enabled = this.enabled;
    return manager;
  }
}
