import { describe, it, expect } from "vitest";
import { PacketBuilder, PacketType } from "../../src/network/Packet.js";

describe("Packet", () => {
  it("should create packet with builder", () => {
    const builder = new PacketBuilder();
    const packet = builder
      .setType(PacketType.Data)
      .setSequence(1)
      .setChannel(0)
      .setPriority(0)
      .setPayload({ test: "data" })
      .build();

    expect(packet.header.type).toBe(PacketType.Data);
    expect(packet.header.sequence).toBe(1);
    expect(packet.header.channel).toBe(0);
    expect(packet.payload).toEqual({ test: "data" });
  });

  it("should set default values", () => {
    const builder = new PacketBuilder();
    const packet = builder.build();

    expect(packet.header.type).toBe(PacketType.Data);
    expect(packet.header.sequence).toBe(0);
    expect(packet.header.compressed).toBe(false);
    expect(packet.header.encrypted).toBe(false);
  });
});
