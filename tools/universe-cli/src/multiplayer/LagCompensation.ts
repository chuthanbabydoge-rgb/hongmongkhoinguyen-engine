export class LagCompensation {
  private enabled: boolean;
  private clientLag = new Map<string, number>();

  constructor(enabled: boolean = true) {
    this.enabled = enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setClientLag(clientId: string, lag: number): void {
    this.clientLag.set(clientId, lag);
  }

  getClientLag(clientId: string): number | undefined {
    return this.clientLag.get(clientId);
  }

  compensate(clientId: string, serverTime: number): number {
    if (!this.enabled) {
      return serverTime;
    }
    const lag = this.clientLag.get(clientId);
    if (lag === undefined) {
      return serverTime;
    }
    return serverTime - lag;
  }

  removeClient(clientId: string): void {
    this.clientLag.delete(clientId);
  }

  clear(): void {
    this.clientLag.clear();
  }

  getClientCount(): number {
    return this.clientLag.size;
  }
}
