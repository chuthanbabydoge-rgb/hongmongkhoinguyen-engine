export interface DebugInfo {
  line: number;
  column: number;
  message: string;
  severity: "error" | "warning" | "info";
}

export class ShaderDebugger {
  private debugInfo = new Map<string, DebugInfo[]>();

  addInfo(shaderId: string, info: DebugInfo): void {
    const infos = this.debugInfo.get(shaderId) ?? [];
    infos.push(info);
    this.debugInfo.set(shaderId, infos);
  }

  getInfo(shaderId: string): DebugInfo[] {
    return this.debugInfo.get(shaderId) ?? [];
  }

  getErrors(shaderId: string): DebugInfo[] {
    return this.getInfo(shaderId).filter(i => i.severity === "error");
  }

  getWarnings(shaderId: string): DebugInfo[] {
    return this.getInfo(shaderId).filter(i => i.severity === "warning");
  }

  clear(shaderId: string): void {
    this.debugInfo.delete(shaderId);
  }

  clearAll(): void {
    this.debugInfo.clear();
  }
}
