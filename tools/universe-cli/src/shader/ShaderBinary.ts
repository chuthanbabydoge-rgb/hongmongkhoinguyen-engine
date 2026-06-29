export interface ShaderBinary {
  id: string;
  shaderId: string;
  target: string;
  data: string;
  size: number;
  compressed: boolean;
}

export class ShaderBinaryManager {
  private binaries = new Map<string, ShaderBinary>();

  addBinary(binary: ShaderBinary): void {
    this.binaries.set(binary.id, binary);
  }

  getBinary(id: string): ShaderBinary | undefined {
    return this.binaries.get(id);
  }

  findByShader(shaderId: string): ShaderBinary[] {
    return Array.from(this.binaries.values()).filter(b => b.shaderId === shaderId);
  }

  clear(): void {
    this.binaries.clear();
  }
}
