export class StateSynchronizer {
  private serverState: any = {};
  private clientStates = new Map<string, any>();
  private enabled: boolean;

  constructor(enabled: boolean = true) {
    this.enabled = enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setServerState(state: any): void {
    if (!this.enabled) {
      return;
    }
    this.serverState = { ...state };
  }

  getServerState(): any {
    return { ...this.serverState };
  }

  setClientState(clientId: string, state: any): void {
    if (!this.enabled) {
      return;
    }
    this.clientStates.set(clientId, { ...state });
  }

  getClientState(clientId: string): any | undefined {
    const state = this.clientStates.get(clientId);
    return state ? { ...state } : undefined;
  }

  removeClient(clientId: string): void {
    this.clientStates.delete(clientId);
  }

  clear(): void {
    this.serverState = {};
    this.clientStates.clear();
  }

  getClientCount(): number {
    return this.clientStates.size;
  }
}
