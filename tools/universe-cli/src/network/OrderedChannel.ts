import { Channel, ChannelType } from "./Channel.js";
import { Packet } from "./Packet.js";

export class OrderedChannel implements Channel {
  id: number;
  type: ChannelType;
  priority: number;
  private sendSequence: number;
  private receiveSequence: number;
  private receiveBuffer: Map<number, Packet> = new Map();
  private enabled: boolean;

  constructor(id: number, priority: number = 0) {
    this.id = id;
    this.type = ChannelType.ReliableOrdered;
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
  }

  receive(packet: Packet): Packet | null {
    if (!this.enabled) {
      return null;
    }
    
    if (packet.header.sequence === this.receiveSequence) {
      this.receiveSequence++;
      return packet;
    }
    
    if (packet.header.sequence > this.receiveSequence) {
      this.receiveBuffer.set(packet.header.sequence, packet);
    }
    
    return null;
  }

  processBuffer(): Packet[] {
    const packets: Packet[] = [];
    while (this.receiveBuffer.has(this.receiveSequence)) {
      const packet = this.receiveBuffer.get(this.receiveSequence)!;
      this.receiveBuffer.delete(this.receiveSequence);
      this.receiveSequence++;
      packets.push(packet);
    }
    return packets;
  }

  getSendSequence(): number {
    return this.sendSequence;
  }

  getReceiveSequence(): number {
    return this.receiveSequence;
  }

  getBufferSize(): number {
    return this.receiveBuffer.size;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): OrderedChannel {
    const channel = new OrderedChannel(this.id, this.priority);
    channel.sendSequence = this.sendSequence;
    channel.receiveSequence = this.receiveSequence;
    channel.enabled = this.enabled;
    return channel;
  }
}
