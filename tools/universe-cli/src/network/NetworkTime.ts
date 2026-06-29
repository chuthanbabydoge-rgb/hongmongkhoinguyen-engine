export class NetworkTime {
  private static serverTime = 0;
  private static clientTime = 0;
  private static timeOffset = 0;
  private static timeScale = 1.0;

  static setServerTime(time: number): void {
    NetworkTime.serverTime = time;
    NetworkTime.calculateOffset();
  }

  static setClientTime(time: number): void {
    NetworkTime.clientTime = time;
    NetworkTime.calculateOffset();
  }

  static setTimeScale(scale: number): void {
    NetworkTime.timeScale = scale;
  }

  static getServerTime(): number {
    return NetworkTime.serverTime;
  }

  static getClientTime(): number {
    return NetworkTime.clientTime;
  }

  static getTimeOffset(): number {
    return NetworkTime.timeOffset;
  }

  static getTimeScale(): number {
    return NetworkTime.timeScale;
  }

  static getNetworkTime(): number {
    return NetworkTime.clientTime + NetworkTime.timeOffset;
  }

  private static calculateOffset(): void {
    NetworkTime.timeOffset = NetworkTime.serverTime - NetworkTime.clientTime;
  }

  static tick(deltaTime: number): void {
    NetworkTime.clientTime += deltaTime * NetworkTime.timeScale;
    NetworkTime.serverTime += deltaTime;
  }
}
