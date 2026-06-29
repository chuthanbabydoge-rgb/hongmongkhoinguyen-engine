export interface PacketHeader {
  sequence: number;
  timestamp: number;
  type: PacketType;
  channel: number;
  priority: number;
  compressed: boolean;
  encrypted: boolean;
  checksum?: number;
}

export enum PacketType {
  Connection = "connection",
  Disconnection = "disconnection",
  Heartbeat = "heartbeat",
  Ack = "ack",
  Nak = "nak",
  Data = "data",
  RPC = "rpc",
  Snapshot = "snapshot",
  Delta = "delta",
  Replication = "replication",
  Input = "input",
  State = "state",
  Custom = "custom"
}

export interface Packet {
  header: PacketHeader;
  payload: unknown;
}

export class PacketBuilder {
  private header: Partial<PacketHeader> = {};
  private payload: unknown = null;

  setType(type: PacketType): PacketBuilder {
    this.header.type = type;
    return this;
  }

  setSequence(sequence: number): PacketBuilder {
    this.header.sequence = sequence;
    return this;
  }

  setTimestamp(timestamp: number): PacketBuilder {
    this.header.timestamp = timestamp;
    return this;
  }

  setChannel(channel: number): PacketBuilder {
    this.header.channel = channel;
    return this;
  }

  setPriority(priority: number): PacketBuilder {
    this.header.priority = priority;
    return this;
  }

  setCompressed(compressed: boolean): PacketBuilder {
    this.header.compressed = compressed;
    return this;
  }

  setEncrypted(encrypted: boolean): PacketBuilder {
    this.header.encrypted = encrypted;
    return this;
  }

  setPayload(payload: unknown): PacketBuilder {
    this.payload = payload;
    return this;
  }

  build(): Packet {
    return {
      header: {
        sequence: this.header.sequence || 0,
        timestamp: this.header.timestamp || Date.now(),
        type: this.header.type || PacketType.Data,
        channel: this.header.channel || 0,
        priority: this.header.priority || 0,
        compressed: this.header.compressed || false,
        encrypted: this.header.encrypted || false,
        checksum: this.header.checksum
      },
      payload: this.payload
    };
  }
}
