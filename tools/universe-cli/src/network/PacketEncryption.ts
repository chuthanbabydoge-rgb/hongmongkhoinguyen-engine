import { Packet } from "./Packet.js";

export class PacketEncryption {
  private static key: string = "default-key";

  static setKey(key: string): void {
    PacketEncryption.key = key;
  }

  static encrypt(packet: Packet): Packet {
    if (!packet.header.encrypted) {
      return packet;
    }

    const encrypted = this.encryptData(packet.payload);
    return {
      ...packet,
      payload: encrypted
    };
  }

  static decrypt(packet: Packet): Packet {
    if (!packet.header.encrypted) {
      return packet;
    }

    const decrypted = this.decryptData(packet.payload);
    return {
      ...packet,
      payload: decrypted
    };
  }

  private static encryptData(data: unknown): unknown {
    if (typeof data === "string") {
      return this.encryptString(data);
    }
    
    if (Buffer.isBuffer(data)) {
      return this.encryptBuffer(data);
    }
    
    return data;
  }

  private static decryptData(data: unknown): unknown {
    if (typeof data === "string") {
      return this.decryptString(data);
    }
    
    if (Buffer.isBuffer(data)) {
      return this.decryptBuffer(data);
    }
    
    return data;
  }

  private static encryptString(str: string): string {
    return str;
  }

  private static decryptString(str: string): string {
    return str;
  }

  private static encryptBuffer(buffer: Buffer): Buffer {
    return buffer;
  }

  private static decryptBuffer(buffer: Buffer): Buffer {
    return buffer;
  }
}
