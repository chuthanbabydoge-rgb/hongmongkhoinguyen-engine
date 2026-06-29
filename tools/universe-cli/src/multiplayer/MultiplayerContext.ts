export class MultiplayerContext {
  private maxPlayers = 100;
  private tickRate = 30;
  private enablePrediction = true;
  private enableRollback = true;
  private enableRPC = true;

  setMaxPlayers(max: number): void {
    this.maxPlayers = max;
  }

  getMaxPlayers(): number {
    return this.maxPlayers;
  }

  setTickRate(rate: number): void {
    this.tickRate = rate;
  }

  getTickRate(): number {
    return this.tickRate;
  }

  setPredictionEnabled(enabled: boolean): void {
    this.enablePrediction = enabled;
  }

  isPredictionEnabled(): boolean {
    return this.enablePrediction;
  }

  setRollbackEnabled(enabled: boolean): void {
    this.enableRollback = enabled;
  }

  isRollbackEnabled(): boolean {
    return this.enableRollback;
  }

  setRPCEnabled(enabled: boolean): void {
    this.enableRPC = enabled;
  }

  isRPCEnabled(): boolean {
    return this.enableRPC;
  }

  clone(): MultiplayerContext {
    const context = new MultiplayerContext();
    context.setMaxPlayers(this.maxPlayers);
    context.setTickRate(this.tickRate);
    context.setPredictionEnabled(this.enablePrediction);
    context.setRollbackEnabled(this.enableRollback);
    context.setRPCEnabled(this.enableRPC);
    return context;
  }
}
