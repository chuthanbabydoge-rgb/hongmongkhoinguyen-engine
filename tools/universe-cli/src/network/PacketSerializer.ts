import { Packet, PacketHeader } from "./Packet.js";

export class PacketSerializer {
  static serialize(packet: Packet): Buffer {
    const headerBuffer = this.serializeHeader(packet.header);
    const payloadBuffer = this.serializePayload(packet.payload);
    
    const totalLength = 4 + headerBuffer.length + payloadBuffer.length;
    const buffer = Buffer.alloc(totalLength);
    
    buffer.writeUInt32LE(headerBuffer.length, 0);
    headerBuffer.copy(buffer, 4);
    payloadBuffer.copy(buffer, 4 + headerBuffer.length);
    
    return buffer;
  }

  static deserialize(buffer: Buffer): Packet {
    const headerLength = buffer.readUInt32LE(0);
    const headerBuffer = buffer.slice(4, 4 + headerLength);
    const payloadBuffer = buffer.slice(4 + headerLength);
    
    const header = this.deserializeHeader(headerBuffer);
    const payload = this.deserializePayload(payloadBuffer);
    
    return { header, payload };
  }

  private static serializeHeader(header: PacketHeader): Buffer {
    const buffer = Buffer.alloc(32);
    
    buffer.writeUInt32LE(header.sequence, 0);
    buffer.writeDoubleLE(header.timestamp, 4);
    buffer.writeUInt8(this.packetTypeToByte(header.type), 12);
    buffer.writeUInt8(header.channel, 13);
    buffer.writeUInt8(header.priority, 14);
    buffer.writeUInt8(header.compressed ? 1 : 0, 15);
    buffer.writeUInt8(header.encrypted ? 1 : 0, 16);
    
    if (header.checksum !== undefined) {
      buffer.writeUInt32LE(header.checksum, 20);
    }
    
    return buffer;
  }

  private static deserializeHeader(buffer: Buffer): PacketHeader {
    return {
      sequence: buffer.readUInt32LE(0),
      timestamp: buffer.readDoubleLE(4),
      type: this.byteToPacketType(buffer.readUInt8(12)),
      channel: buffer.readUInt8(13),
      priority: buffer.readUInt8(14),
      compressed: buffer.readUInt8(15) === 1,
      encrypted: buffer.readUInt8(16) === 1,
      checksum: buffer.readUInt32LE(20)
    };
  }

  private static serializePayload(payload: unknown): Buffer {
    if (payload === null || payload === undefined) {
      return Buffer.alloc(0);
    }
    
    if (typeof payload === "string") {
      return Buffer.from(payload, "utf-8");
    }
    
    if (Buffer.isBuffer(payload)) {
      return payload;
    }
    
    return Buffer.from(JSON.stringify(payload), "utf-8");
  }

  private static deserializePayload(buffer: Buffer): unknown {
    if (buffer.length === 0) {
      return null;
    }
    
    try {
      return JSON.parse(buffer.toString("utf-8"));
    } catch {
      return buffer;
    }
  }

  private static packetTypeToByte(type: string): number {
    const types = ["connection", "disconnection", "heartbeat", "ack", "nak", "data", "rpc", "snapshot", "delta", "replication", "input", "state", "custom"];
    return types.indexOf(type) || 0;
  }

  private static byteToPacketType(byte: number): any {
    const types = ["connection", "disconnection", "heartbeat", "ack", "nak", "data", "rpc", "snapshot", "delta", "replication", "input", "state", "custom"];
    return (types[byte] || "data") as any;
  }
}
