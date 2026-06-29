import { Channel, ChannelType } from "./Channel.js";
import { Packet } from "./Packet.js";

export class ReliableChannel implements Channel {
  id: number;
  type: ChannelType;
  priority: number;
  private sendSequence: number;
  private receiveSequence: number;
  private unackedPackets: Map<number, Packet> = new Map();
  private enabled: boolean;

  constructor(id: number, priority: number = 0) {
    this.id = id;
    this.type = ChannelType.Reliable;
    this.priority = priority;
    this.sendSequence = 0;
    this.receiveSequence = 0;
    this.enabled = true;
  }

  send(packet: Packet): void {
    if (!this.enabled) {
      return;
    }
    packet.header.sequence = this.sendSequence++;
    this.unackedPackets.set(packet.header.sequence, packet);
  }

  receive(packet: Packet): void {
    if (!this.enabled) {
      return;
    }
    if (packet.header.sequence === this.receiveSequence) {
      this.receiveSequence++;
    }
  }

  ack(sequence: number): void {
    this.unackedPackets.delete(sequence);
  }

  resend(sequence: number): Packet | undefined {
    return this.unackedPackets.get(sequence);
  }

  getUnackedCount(): number {
    return this.unackedPackets.size;
  }

  getSendSequence(): number {
    return this.sendSequence;
  }

  getReceiveSequence(): number {
    return this.receiveSequence;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): ReliableChannel {
    const channel = new ReliableChannel(this.id, this.priority);
    channel.sendSequence = this.sendSequence;
    channel.receiveSequence = this.receiveSequence;
    channel.enabled = this.enabled;
    return channel;
  }
}
