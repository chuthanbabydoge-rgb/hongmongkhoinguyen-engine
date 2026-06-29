import { describe, it, expect } from "vitest";
import { ReliableChannel } from "../../src/network/ReliableChannel.js";
import { UnreliableChannel } from "../../src/network/UnreliableChannel.js";
import { OrderedChannel } from "../../src/network/OrderedChannel.js";
import { PacketBuilder, PacketType } from "../../src/network/Packet.js";

describe("ReliableChannel", () => {
  it("should create reliable channel", () => {
    const channel = new ReliableChannel(0, 0);
    expect(channel.id).toBe(0);
    expect(channel.type).toBe("reliable");
  });

  it("should send and track packets", () => {
    const channel = new ReliableChannel(0, 0);
    const packet = new PacketBuilder().setType(PacketType.Data).build();
    channel.send(packet);
    expect(packet.header.sequence).toBe(0);
    expect(channel.getUnackedCount()).toBe(1);
  });

  it("should ack packets", () => {
    const channel = new ReliableChannel(0, 0);
    const packet = new PacketBuilder().setType(PacketType.Data).build();
    channel.send(packet);
    channel.ack(0);
    expect(channel.getUnackedCount()).toBe(0);
  });
});

describe("UnreliableChannel", () => {
  it("should create unreliable channel", () => {
    const channel = new UnreliableChannel(0, 0);
    expect(channel.id).toBe(0);
    expect(channel.type).toBe("unreliable");
  });

  it("should send packets without tracking", () => {
    const channel = new UnreliableChannel(0, 0);
    const packet = new PacketBuilder().setType(PacketType.Data).build();
    channel.send(packet);
    expect(packet.header.sequence).toBe(0);
  });
});

describe("OrderedChannel", () => {
  it("should create ordered channel", () => {
    const channel = new OrderedChannel(0, 0);
    expect(channel.id).toBe(0);
    expect(channel.type).toBe("reliable-ordered");
  });

  it("should receive in-order packets", () => {
    const channel = new OrderedChannel(0, 0);
    const packet = new PacketBuilder().setType(PacketType.Data).build();
    const received = channel.receive(packet);
    expect(received).toBe(packet);
  });

  it("should buffer out-of-order packets", () => {
    const channel = new OrderedChannel(0, 0);
    const packet = new PacketBuilder().setSequence(1).setType(PacketType.Data).build();
    const received = channel.receive(packet);
    expect(received).toBeNull();
    expect(channel.getBufferSize()).toBe(1);
  });
});
