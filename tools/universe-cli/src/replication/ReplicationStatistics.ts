export class ReplicationStatistics {
  private entitiesReplicated = 0;
  private componentsReplicated = 0;
  private snapshotsSent = 0;
  private snapshotsReceived = 0;
  private deltaSize = 0;
  private fullSize = 0;
  private bandwidthUsed = 0;

  incrementEntitiesReplicated(): void {
    this.entitiesReplicated++;
  }

  getEntitiesReplicated(): number {
    return this.entitiesReplicated;
  }

  incrementComponentsReplicated(): void {
    this.componentsReplicated++;
  }

  getComponentsReplicated(): number {
    return this.componentsReplicated;
  }

  incrementSnapshotsSent(): void {
    this.snapshotsSent++;
  }

  getSnapshotsSent(): number {
    return this.snapshotsSent;
  }

  incrementSnapshotsReceived(): void {
    this.snapshotsReceived++;
  }

  getSnapshotsReceived(): number {
    return this.snapshotsReceived;
  }

  addDeltaSize(size: number): void {
    this.deltaSize += size;
  }

  getDeltaSize(): number {
    return this.deltaSize;
  }

  addFullSize(size: number): void {
    this.fullSize += size;
  }

  getFullSize(): number {
    return this.fullSize;
  }

  addBandwidthUsed(bytes: number): void {
    this.bandwidthUsed += bytes;
  }

  getBandwidthUsed(): number {
    return this.bandwidthUsed;
  }

  getCompressionRatio(): number {
    if (this.fullSize === 0) {
      return 0;
    }
    return 1 - (this.deltaSize / this.fullSize);
  }

  reset(): void {
    this.entitiesReplicated = 0;
    this.componentsReplicated = 0;
    this.snapshotsSent = 0;
    this.snapshotsReceived = 0;
    this.deltaSize = 0;
    this.fullSize = 0;
    this.bandwidthUsed = 0;
  }
}
