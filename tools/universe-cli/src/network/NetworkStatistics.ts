export class NetworkStatistics {
  private packetsSent = 0;
  private packetsReceived = 0;
  private bytesSent = 0;
  private bytesReceived = 0;
  private rtt = 0;
  private jitter = 0;
  private packetLoss = 0;
  private bandwidthUpload = 0;
  private bandwidthDownload = 0;
  private replicationCount = 0;
  private snapshotSize = 0;

  trackSent(data: unknown): void {
    this.packetsSent++;
    this.bytesSent += this.calculateSize(data);
  }

  trackReceived(data: unknown): void {
    this.packetsReceived++;
    this.bytesReceived += this.calculateSize(data);
  }

  trackBroadcast(data: unknown): void {
    this.packetsSent++;
    this.bytesSent += this.calculateSize(data);
  }

  trackReplication(): void {
    this.replicationCount++;
  }

  trackSnapshot(size: number): void {
    this.snapshotSize = size;
  }

  updateRTT(rtt: number): void {
    this.rtt = rtt;
  }

  updateJitter(jitter: number): void {
    this.jitter = jitter;
  }

  updatePacketLoss(loss: number): void {
    this.packetLoss = loss;
  }

  updateBandwidth(upload: number, download: number): void {
    this.bandwidthUpload = upload;
    this.bandwidthDownload = download;
  }

  getPacketsSent(): number {
    return this.packetsSent;
  }

  getPacketsReceived(): number {
    return this.packetsReceived;
  }

  getBytesSent(): number {
    return this.bytesSent;
  }

  getBytesReceived(): number {
    return this.bytesReceived;
  }

  getRTT(): number {
    return this.rtt;
  }

  getJitter(): number {
    return this.jitter;
  }

  getPacketLoss(): number {
    return this.packetLoss;
  }

  getBandwidthUpload(): number {
    return this.bandwidthUpload;
  }

  getBandwidthDownload(): number {
    return this.bandwidthDownload;
  }

  getReplicationCount(): number {
    return this.replicationCount;
  }

  getSnapshotSize(): number {
    return this.snapshotSize;
  }

  reset(): void {
    this.packetsSent = 0;
    this.packetsReceived = 0;
    this.bytesSent = 0;
    this.bytesReceived = 0;
    this.replicationCount = 0;
    this.snapshotSize = 0;
  }

  private calculateSize(data: unknown): number {
    if (typeof data === "string") {
      return data.length;
    }

    if (Buffer.isBuffer(data)) {
      return data.length;
    }

    if (typeof data === "object") {
      return JSON.stringify(data).length;
    }

    return 0;
  }
}
