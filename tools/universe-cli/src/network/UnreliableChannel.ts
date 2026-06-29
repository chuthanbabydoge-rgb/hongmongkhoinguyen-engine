import { Channel, ChannelType } from "./Channel.js";
import { Packet } from "./Packet.js";

export class UnreliableChannel implements Channel {
  id: number;
  type: ChannelType;
  priority: number;
  private sendSequence: number;
  private enabled: boolean;

  constructor(id: number, priority: number = 0) {
    this.id = id;
    this.type = ChannelType.Unreliable;
    this.priority = priority;
    this.sendSequence = 0;
    this.enabled = true;
  }

  send(packet: Packet): void {
    if (!this.enabled) {
      return;
    }
    packet.header.sequence = this.sendSequence++;
  }

  receive(packet: Packet): void {
    if (!this.enabled) {
      return;
    }
  }

  getSendSequence(): number {
    return this.sendSequence;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): UnreliableChannel {
    const channel = new UnreliableChannel(this.id, this.priority);
    channel.sendSequence = this.sendSequence;
    channel.enabled = this.enabled;
    return channel;
  }
}
