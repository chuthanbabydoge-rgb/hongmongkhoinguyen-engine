export enum ReplicationChannelType {
  Reliable = "reliable",
  Unreliable = "unreliable",
  ReliableOrdered = "reliable_ordered",
  ReliableSequenced = "reliable_sequenced"
}

export class ReplicationChannel {
  id: string;
  type: ReplicationChannelType;
  bandwidthLimit: number;
  priority: number;

  constructor(id: string, type: ReplicationChannelType = ReplicationChannelType.Reliable) {
    this.id = id;
    this.type = type;
    this.bandwidthLimit = 0;
    this.priority = 0;
  }

  setBandwidthLimit(limit: number): void {
    this.bandwidthLimit = limit;
  }

  getBandwidthLimit(): number {
    return this.bandwidthLimit;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  getPriority(): number {
    return this.priority;
  }

  clone(): ReplicationChannel {
    const channel = new ReplicationChannel(this.id, this.type);
    channel.bandwidthLimit = this.bandwidthLimit;
    channel.priority = this.priority;
    return channel;
  }
}
