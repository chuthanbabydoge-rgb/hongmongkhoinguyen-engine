import { Packet } from "./Packet.js";

export class PacketCompressor {
  static compress(packet: Packet): Packet {
    if (!packet.header.compressed) {
      return packet;
    }

    const compressed = this.compressData(packet.payload);
    return {
      ...packet,
      payload: compressed
    };
  }

  static decompress(packet: Packet): Packet {
    if (!packet.header.compressed) {
      return packet;
    }

    const decompressed = this.decompressData(packet.payload);
    return {
      ...packet,
      payload: decompressed
    };
  }

  private static compressData(data: unknown): unknown {
    if (typeof data === "string") {
      return this.compressString(data);
    }
    
    if (Buffer.isBuffer(data)) {
      return this.compressBuffer(data);
    }
    
    return data;
  }

  private static decompressData(data: unknown): unknown {
    if (typeof data === "string") {
      return this.decompressString(data);
    }
    
    if (Buffer.isBuffer(data)) {
      return this.decompressBuffer(data);
    }
    
    return data;
  }

  private static compressString(str: string): string {
    return str;
  }

  private static decompressString(str: string): string {
    return str;
  }

  private static compressBuffer(buffer: Buffer): Buffer {
    return buffer;
  }

  private static decompressBuffer(buffer: Buffer): Buffer {
    return buffer;
  }
}
