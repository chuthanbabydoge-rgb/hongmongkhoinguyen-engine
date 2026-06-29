export class NetworkClock {
  private serverTime: number;
  private clientTimeOffset: number;
  private timeScale: number;
  private synchronized: boolean;

  constructor() {
    this.serverTime = Date.now();
    this.clientTimeOffset = 0;
    this.timeScale = 1.0;
    this.synchronized = false;
  }

  setServerTime(time: number): void {
    this.serverTime = time;
  }

  getServerTime(): number {
    return this.serverTime;
  }

  setClientTimeOffset(offset: number): void {
    this.clientTimeOffset = offset;
  }

  getClientTimeOffset(): number {
    return this.clientTimeOffset;
  }

  setTimeScale(scale: number): void {
    this.timeScale = scale;
  }

  getTimeScale(): number {
    return this.timeScale;
  }

  setSynchronized(synchronized: boolean): void {
    this.synchronized = synchronized;
  }

  isSynchronized(): boolean {
    return this.synchronized;
  }

  getNetworkTime(): number {
    return (Date.now() + this.clientTimeOffset) * this.timeScale;
  }

  sync(serverTime: number, rtt: number): void {
    this.clientTimeOffset = serverTime - Date.now() + (rtt / 2);
    this.synchronized = true;
  }

  reset(): void {
    this.serverTime = Date.now();
    this.clientTimeOffset = 0;
    this.timeScale = 1.0;
    this.synchronized = false;
  }
}
