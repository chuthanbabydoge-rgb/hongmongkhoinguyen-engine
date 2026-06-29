export class ReplicationContext {
  private tickRate = 30;
  private snapshotInterval = 100;
  private deltaCompressionEnabled = true;
  private interestManagementEnabled = true;
  private relevanceRadius = 1000;

  getTickRate(): number {
    return this.tickRate;
  }

  setTickRate(rate: number): void {
    this.tickRate = rate;
  }

  getSnapshotInterval(): number {
    return this.snapshotInterval;
  }

  setSnapshotInterval(interval: number): void {
    this.snapshotInterval = interval;
  }

  isDeltaCompressionEnabled(): boolean {
    return this.deltaCompressionEnabled;
  }

  setDeltaCompressionEnabled(enabled: boolean): void {
    this.deltaCompressionEnabled = enabled;
  }

  isInterestManagementEnabled(): boolean {
    return this.interestManagementEnabled;
  }

  setInterestManagementEnabled(enabled: boolean): void {
    this.interestManagementEnabled = enabled;
  }

  getRelevanceRadius(): number {
    return this.relevanceRadius;
  }

  setRelevanceRadius(radius: number): void {
    this.relevanceRadius = radius;
  }

  clone(): ReplicationContext {
    const context = new ReplicationContext();
    context.tickRate = this.tickRate;
    context.snapshotInterval = this.snapshotInterval;
    context.deltaCompressionEnabled = this.deltaCompressionEnabled;
    context.interestManagementEnabled = this.interestManagementEnabled;
    context.relevanceRadius = this.relevanceRadius;
    return context;
  }
}
